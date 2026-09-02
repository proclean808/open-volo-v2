from __future__ import annotations

import json
import re
from pathlib import Path

from autopilot.ir.capability import Capability, classify, infer_kind, slug_id

_MAKE = re.compile(r"^([A-Za-z0-9][^:\n#]*):", re.MULTILINE)


def analyze_commands(root: Path, policy: str) -> list[Capability]:
    caps: list[Capability] = []
    pkg = root / "package.json"
    if pkg.is_file():
        try:
            data = json.loads(pkg.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            data = {}
        scripts = data.get("scripts") or {}
        if isinstance(scripts, dict):
            for name, cmd in scripts.items():
                kind = infer_kind(str(name), str(cmd))
                if kind == "UNKNOWN":
                    kind = "EXECUTE"
                risk, approval, side, reversible, evidence = classify(kind, policy)
                caps.append(
                    Capability(
                        id=slug_id("cmd", "npm", str(name)),
                        name=f"npm run {name}",
                        source={"file": "package.json", "symbol": f"scripts.{name}"},
                        kind=kind,
                        risk=risk,
                        approval=approval,
                        side_effect=side,
                        reversible=reversible,
                        inputs={"cwd": "path"},
                        outputs={"exit_code": "integer"},
                        evidence_required=evidence,
                    )
                )
    makefile = root / "Makefile"
    if makefile.is_file():
        text = makefile.read_text(encoding="utf-8", errors="replace")
        for match in _MAKE.finditer(text):
            target = match.group(1).strip()
            if target.startswith(".") or "=" in target:
                continue
            kind = infer_kind(target, "make")
            if kind == "UNKNOWN":
                kind = "EXECUTE"
            risk, approval, side, reversible, evidence = classify(kind, policy)
            caps.append(
                Capability(
                    id=slug_id("cmd", "make", target),
                    name=f"make {target}",
                    source={"file": "Makefile", "symbol": target},
                    kind=kind,
                    risk=risk,
                    approval=approval,
                    side_effect=side,
                    reversible=reversible,
                    evidence_required=evidence,
                )
            )
    return caps
