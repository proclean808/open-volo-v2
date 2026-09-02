from __future__ import annotations

import re
from pathlib import Path

from autopilot.ir.capability import Capability, classify, slug_id

_EXPRESS = re.compile(
    r"""(?:app|router)\.(get|post|put|patch|delete|all)\(\s*['"`]([^'"`]+)['"`]""",
    re.IGNORECASE,
)
_FASTAPI = re.compile(
    r"""@(?:app|router)\.(get|post|put|patch|delete)\(\s*['"]([^'"]+)['"]""",
    re.IGNORECASE,
)
_FLASK = re.compile(
    r"""@\w+\.route\(\s*['"]([^'"]+)['"](?:.*methods\s*=\s*\[['"](\w+)['"])?""",
    re.IGNORECASE,
)
_TANSTACK = re.compile(r'createFileRoute\(\s*[\'"]([^\'"]+)[\'"]')


def analyze_routes(path: Path, rel: str, policy: str) -> list[Capability]:
    text = path.read_text(encoding="utf-8", errors="replace")
    found: list[tuple[str, str]] = []
    for match in _EXPRESS.finditer(text):
        found.append((match.group(1).upper(), match.group(2)))
    for match in _FASTAPI.finditer(text):
        found.append((match.group(1).upper(), match.group(2)))
    for match in _FLASK.finditer(text):
        method = (match.group(2) or "GET").upper()
        found.append((method, match.group(1)))
    for match in _TANSTACK.finditer(text):
        found.append(("GET", match.group(1)))

    caps: list[Capability] = []
    seen: set[str] = set()
    for method, route in found:
        key = f"{method} {route}"
        if key in seen:
            continue
        seen.add(key)
        kind = {
            "GET": "READ",
            "HEAD": "READ",
            "OPTIONS": "READ",
            "POST": "WRITE",
            "PUT": "WRITE",
            "PATCH": "WRITE",
            "DELETE": "DESTRUCTIVE",
        }.get(method, "UNKNOWN")
        risk, approval, side, reversible, evidence = classify(kind, policy)
        caps.append(
            Capability(
                id=slug_id("route", method, route),
                name=f"{method} {route}",
                source={"file": rel, "symbol": key},
                kind=kind,
                risk=risk,
                approval=approval,
                side_effect=side,
                reversible=reversible,
                evidence_required=evidence,
            )
        )
    return caps
