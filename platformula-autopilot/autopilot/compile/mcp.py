from __future__ import annotations

import json
from typing import Any


def render_mcp(report: dict[str, Any]) -> str:
    tools = []
    for cap in report.get("capabilities", []):
        if cap.get("approval") == "BLOCKED":
            continue
        tools.append(
            {
                "name": cap["id"],
                "description": cap["name"],
                "inputSchema": {
                    "type": "object",
                    "properties": {
                        key: {"type": value} for key, value in (cap.get("inputs") or {}).items()
                    },
                },
            }
        )
    payload = {
        "mcpServers": {
            "platformula-autopilot": {
                "command": "python",
                "args": ["-m", "autopilot", "status"],
            }
        },
        "tools": tools[:80],
    }
    return json.dumps(payload, indent=2, sort_keys=True) + "\n"
