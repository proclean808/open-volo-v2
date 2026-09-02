from __future__ import annotations

from typing import Any


def render_agents(report: dict[str, Any]) -> str:
    name = report.get("target", {}).get("name", "repository")
    total = report.get("summary", {}).get("total", 0)
    return (
        f"# AGENTS.md — {name}\n\n"
        "Compiled by platformula-autopilot. Capabilities are available only when observed.\n\n"
        f"- Capability IR v{report.get('version')}\n"
        f"- Observed capabilities: {total}\n"
        f"- Policy: {report.get('policy', {}).get('name')}\n"
        "- Unknown ⇒ BLOCKED\n"
        "- α Builder is LOCKED until the Analyzer gate is frozen.\n"
    )
