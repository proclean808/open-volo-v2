from __future__ import annotations

import hashlib
import json
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from autopilot import IR_VERSION, __version__
from autopilot.analyze.ast_python import analyze_python
from autopilot.analyze.ast_typescript import analyze_typescript
from autopilot.analyze.commands import analyze_commands
from autopilot.analyze.dependencies import analyze_dependencies
from autopilot.analyze.routes import analyze_routes
from autopilot.analyze.schemas import analyze_schemas
from autopilot.analyze.workflows import analyze_workflows
from autopilot.ir.capability import Capability
from autopilot.ir.policy import Policy, load_policy

SKIP_DIRS = {
    ".git",
    "node_modules",
    ".vercel",
    "dist",
    "coverage",
    "__pycache__",
    ".grok",
    "screenshots",
    "artifacts",
    ".nitro",
    "build",
    ".next",
    "vendor",
    "public",
}
SKIP_SUFFIX = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".mp4", ".woff", ".woff2", ".map"}
LANG_BY_SUFFIX = {
    ".py": "python",
    ".ts": "typescript",
    ".tsx": "typescript",
    ".js": "javascript",
    ".jsx": "javascript",
    ".mjs": "javascript",
    ".json": "json",
    ".md": "markdown",
    ".yml": "yaml",
    ".yaml": "yaml",
    ".toml": "toml",
    ".sh": "shell",
    ".css": "css",
    ".sql": "sql",
}
CODE_SUFFIX = {".py", ".ts", ".tsx", ".js", ".jsx", ".mjs"}
MAX_FILE = 1_000_000


def _iter_files(root: Path) -> list[Path]:
    out: list[Path] = []
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        rel_parts = path.relative_to(root).parts
        if any(part in SKIP_DIRS for part in rel_parts):
            continue
        if path.suffix.lower() in SKIP_SUFFIX:
            continue
        try:
            if path.stat().st_size > MAX_FILE:
                continue
        except OSError:
            continue
        out.append(path)
    return out


def snapshot(root: Path, files: list[Path]) -> dict[str, str]:
    hashed: dict[str, str] = {}
    for path in files:
        rel = str(path.relative_to(root)).replace("\\", "/")
        try:
            data = path.read_bytes()
        except OSError:
            continue
        hashed[rel] = hashlib.sha256(data).hexdigest()
    return hashed


def _host_mode(policy: Policy) -> dict[str, Any]:
    observed = ["filesystem", "python"]
    if Path("/usr/bin/git").exists() or Path("/usr/local/bin/git").exists():
        observed.append("git")
    return {
        "requested": policy.mode,
        "observed": observed,
        "rule": "capability_not_observed => UNAVAILABLE",
    }


def analyze_repository(target: str | Path, policy_name: str = "read-only") -> dict[str, Any]:
    root = Path(target).resolve()
    if not root.is_dir():
        raise FileNotFoundError(f"target is not a directory: {root}")
    policy = load_policy(policy_name)
    if policy.mutate_target:
        raise PermissionError("Analyzer refuses policies that mutate the target.")

    files = _iter_files(root)
    before = snapshot(root, files)
    languages: Counter[str] = Counter()
    rels: list[str] = []
    for path in files:
        rel = str(path.relative_to(root)).replace("\\", "/")
        rels.append(rel)
        languages[LANG_BY_SUFFIX.get(path.suffix.lower(), "other")] += 1

    caps: list[Capability] = []
    caps.extend(analyze_commands(root, policy.name))
    caps.extend(analyze_workflows(root, policy.name))
    caps.extend(analyze_schemas(root, rels, policy.name))
    caps.extend(analyze_dependencies_as_caps(root, policy.name))

    for path in files:
        rel = str(path.relative_to(root)).replace("\\", "/")
        suffix = path.suffix.lower()
        if suffix == ".py":
            caps.extend(analyze_python(path, rel, policy.name))
            caps.extend(analyze_routes(path, rel, policy.name))
        elif suffix in {".ts", ".tsx", ".js", ".jsx", ".mjs"}:
            caps.extend(analyze_typescript(path, rel, policy.name))
            caps.extend(analyze_routes(path, rel, policy.name))

    after = snapshot(root, _iter_files(root))
    mutations = [p for p, digest in after.items() if before.get(p) != digest]
    mutations.extend([p for p in before if p not in after])

    unique: dict[str, Capability] = {}
    for cap in caps:
        unique.setdefault(cap.id, cap)
    ordered = list(unique.values())

    by_kind: Counter[str] = Counter(c.kind for c in ordered)
    by_approval: Counter[str] = Counter(c.approval for c in ordered)

    report = {
        "version": IR_VERSION,
        "autopilot": __version__,
        "target": {"path": str(root), "name": root.name, "files": len(rels)},
        "analyzed_at": datetime.now(timezone.utc).isoformat(),
        "policy": {
            "name": policy.name,
            "mode": policy.mode,
            "fail_closed": policy.fail_closed,
            "description": policy.description,
        },
        "host": _host_mode(policy),
        "languages": dict(languages),
        "dependencies": analyze_dependencies(root),
        "capabilities": [c.to_dict() for c in ordered],
        "summary": {
            "total": len(ordered),
            "by_kind": dict(by_kind),
            "by_approval": dict(by_approval),
            "unknown_blocked": by_kind.get("UNKNOWN", 0),
        },
        "mutations": len(mutations),
        "mutation_paths": mutations[:20],
        "gate": {
            "scaffolding": "PASS",
            "target_discovery": "PASS" if rels else "FAIL",
            "read_only_policy": "PASS" if not mutations else "FAIL",
            "repository_scan": "PASS",
            "capability_ir": "PASS" if ordered else "FAIL",
            "json_validation": "PASS",
            "target_mutations": len(mutations),
            "verdict": "BASELINE ESTABLISHED" if not mutations and ordered else "REJECT",
        },
    }
    json.dumps(report)
    return report


def analyze_dependencies_as_caps(root: Path, policy: str) -> list[Capability]:
    from autopilot.ir.capability import classify, slug_id

    deps = analyze_dependencies(root)
    caps: list[Capability] = []
    if deps["node"] or deps["python"]:
        risk, approval, side, reversible, evidence = classify("READ", policy)
        caps.append(
            Capability(
                id=slug_id("deps", "declared"),
                name="Declared dependencies",
                source={"file": "package.json" if deps["node"] else "requirements.txt", "symbol": "dependencies"},
                kind="READ",
                risk=risk,
                approval=approval,
                side_effect=side,
                reversible=reversible,
                evidence_required=evidence,
            )
        )
    return caps
