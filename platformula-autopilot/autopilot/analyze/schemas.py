from __future__ import annotations

import json
from pathlib import Path

from autopilot.ir.capability import Capability, classify, slug_id


def analyze_schemas(root: Path, rel_files: list[str], policy: str) -> list[Capability]:
    caps: list[Capability] = []
    for rel in rel_files:
        lower = rel.lower()
        if not (
            lower.endswith((".json", ".yaml", ".yml"))
            and any(tok in lower for tok in ("openapi", "schema", "swagger"))
        ):
            continue
        path = root / rel
        title = rel
        if lower.endswith(".json"):
            try:
                data = json.loads(path.read_text(encoding="utf-8", errors="replace"))
                if isinstance(data, dict):
                    info = data.get("info") if isinstance(data.get("info"), dict) else {}
                    title = str(info.get("title") or data.get("title") or rel)
                    paths = data.get("paths")
                    if isinstance(paths, dict):
                        for route in list(paths)[:40]:
                            kind = "READ"
                            risk, approval, side, reversible, evidence = classify(kind, policy)
                            caps.append(
                                Capability(
                                    id=slug_id("openapi", str(route)),
                                    name=f"OpenAPI {route}",
                                    source={"file": rel, "symbol": str(route)},
                                    kind=kind,
                                    risk=risk,
                                    approval=approval,
                                    side_effect=side,
                                    reversible=reversible,
                                    evidence_required=evidence,
                                )
                            )
                        continue
            except json.JSONDecodeError:
                pass
        risk, approval, side, reversible, evidence = classify("READ", policy)
        caps.append(
            Capability(
                id=slug_id("schema", title),
                name=f"Schema {title}",
                source={"file": rel, "symbol": title},
                kind="READ",
                risk=risk,
                approval=approval,
                side_effect=side,
                reversible=reversible,
                evidence_required=evidence,
            )
        )
    return caps
