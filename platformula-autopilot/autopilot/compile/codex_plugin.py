from __future__ import annotations

import json
from typing import Any


def render_plugin(report: dict[str, Any]) -> str:
    caps = report.get("capabilities", [])
    tools = [
        {
            "name": c["id"],
            "description": c["name"],
            "kind": c["kind"],
            "approval": c["approval"],
            "observed": c.get("observed", True),
        }
        for c in caps
        if c.get("approval") != "BLOCKED"
    ]
    payload = {
        "name": "platformula-autopilot",
        "version": report.get("autopilot", "0.1.0"),
        "description": "Capability contracts compiled from observed repository operations.",
        "fail_closed": True,
        "host_modes": ["FULL", "BOUNDED", "ADVISORY", "UNSUPPORTED"],
        "target": report.get("target"),
        "skills": [
            "repo-analyzer",
            "capability-compiler",
            "bounded-builder",
            "independent-verifier",
            "donor-assimilator",
            "release-preflight",
        ],
        "tools": tools[:80],
        "policy": report.get("policy"),
    }
    return json.dumps(payload, indent=2, sort_keys=True) + "\n"
