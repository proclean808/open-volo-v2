from __future__ import annotations

from pathlib import Path

from autopilot.ir.capability import Capability, classify, infer_kind, slug_id


def analyze_workflows(root: Path, policy: str) -> list[Capability]:
    caps: list[Capability] = []
    gh = root / ".github" / "workflows"
    if not gh.is_dir():
        return caps
    for path in sorted(gh.glob("*.y*ml")):
        rel = str(path.relative_to(root)).replace("\\", "/")
        name = path.stem
        kind = infer_kind(name, "workflow ci")
        if kind == "UNKNOWN":
            kind = "EXECUTE"
        risk, approval, side, reversible, evidence = classify(kind, policy)
        caps.append(
            Capability(
                id=slug_id("workflow", name),
                name=f"GitHub workflow {name}",
                source={"file": rel, "symbol": name},
                kind=kind,
                risk=risk,
                approval=approval,
                side_effect=side,
                reversible=reversible,
                evidence_required=evidence,
            )
        )
    return caps
