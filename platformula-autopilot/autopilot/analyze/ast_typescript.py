from __future__ import annotations

import re
from pathlib import Path

from autopilot.ir.capability import Capability, classify, infer_kind, slug_id

_EXPORT_FN = re.compile(
    r"export\s+(?:async\s+)?function\s+([A-Za-z_][\w]*)",
    re.MULTILINE,
)
_EXPORT_CONST = re.compile(
    r"export\s+const\s+([A-Za-z_][\w]*)\s*=",
    re.MULTILINE,
)
_ROUTE = re.compile(r'createFileRoute\(\s*[\'"]([^\'"]+)[\'"]')
_SERVER_FN = re.compile(r"(?:export\s+)?const\s+([A-Za-z_][\w]*)\s*=\s*createServerFn")


def analyze_typescript(path: Path, rel: str, policy: str) -> list[Capability]:
    text = path.read_text(encoding="utf-8", errors="replace")
    names: list[tuple[str, str]] = []
    for match in _EXPORT_FN.finditer(text):
        names.append((match.group(1), "function"))
    for match in _EXPORT_CONST.finditer(text):
        names.append((match.group(1), "const"))
    for match in _SERVER_FN.finditer(text):
        names.append((match.group(1), "serverfn"))
    for match in _ROUTE.finditer(text):
        names.append((f"route:{match.group(1)}", "route"))

    extra_bits = []
    low = text.lower()
    if "fetch(" in low or "axios" in low:
        extra_bits.append("network fetch")
    if "localstorage" in low or "writefile" in low:
        extra_bits.append("write")
    if "child_process" in low or "spawn(" in low:
        extra_bits.append("exec subprocess")
    extra = " ".join(extra_bits)

    caps: list[Capability] = []
    seen: set[str] = set()
    for name, form in names:
        if name in seen:
            continue
        seen.add(name)
        kind = infer_kind(name, f"{form} {extra}")
        if form == "route":
            kind = "READ" if kind == "UNKNOWN" else kind
        risk, approval, side, reversible, evidence = classify(kind, policy)
        caps.append(
            Capability(
                id=slug_id("ts", Path(rel).stem, name),
                name=name,
                source={"file": rel, "symbol": name, "lang": "typescript"},
                kind=kind,
                risk=risk,
                approval=approval,
                side_effect=side,
                reversible=reversible,
                evidence_required=evidence,
            )
        )
    return caps
