from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from autopilot.compile.agents_md import render_agents
from autopilot.compile.codex_plugin import render_plugin
from autopilot.compile.mcp import render_mcp
from autopilot.compile.openapi import render_openapi
from autopilot.compile.skills import render_skills


def compile_from_map(report: dict[str, Any], out: Path) -> Path:
    out.mkdir(parents=True, exist_ok=True)
    (out / "capability-map.json").write_text(
        json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )
    plugin_dir = out / ".codex-plugin"
    plugin_dir.mkdir(exist_ok=True)
    (plugin_dir / "plugin.json").write_text(render_plugin(report), encoding="utf-8")
    well = out / ".well-known"
    well.mkdir(exist_ok=True)
    (well / "ai-plugin.json").write_text(
        json.dumps(
            {
                "schema_version": "v1",
                "name_for_human": (report.get("target") or {}).get("name", "autopilot"),
                "name_for_model": "platformula_autopilot",
                "description_for_human": "Observed tools compiled from Capability IR. Unknown is UNAVAILABLE.",
                "description_for_model": "Call only listed tools. Fail closed on UNKNOWN.",
                "auth": {"type": "none"},
                "api": {"type": "openapi", "url": "openapi/tools.openapi.json"},
            },
            indent=2,
            sort_keys=True,
        )
        + "\n",
        encoding="utf-8",
    )
    (out / ".mcp.json").write_text(render_mcp(report), encoding="utf-8")
    skills_dir = out / "skills"
    render_skills(report, skills_dir)
    openapi_dir = out / "openapi"
    openapi_dir.mkdir(exist_ok=True)
    (openapi_dir / "tools.openapi.json").write_text(render_openapi(report), encoding="utf-8")
    (out / "AGENTS.md").write_text(render_agents(report), encoding="utf-8")
    policy_map = {
        "policy": report.get("policy"),
        "host": report.get("host"),
        "fail_closed": True,
    }
    (out / "policy-map.json").write_text(
        json.dumps(policy_map, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )
    manifest = {
        "name": report.get("target", {}).get("name"),
        "ir": report.get("version"),
        "capabilities": report.get("summary", {}).get("total"),
        "artifacts": sorted(
            str(p.relative_to(out)).replace("\\", "/")
            for p in out.rglob("*")
            if p.is_file()
        ),
    }
    (out / "MANIFEST.json").write_text(
        json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )
    return out
