from __future__ import annotations

from pathlib import Path
from typing import Any

BUNDLES = {
    "repository-navigation": ("READ",),
    "build": ("EXECUTE",),
    "verify": ("READ", "EXECUTE"),
}


def render_skills(report: dict[str, Any], out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    caps = report.get("capabilities", [])
    for name, kinds in BUNDLES.items():
        matched = [c for c in caps if c.get("kind") in kinds and c.get("approval") != "BLOCKED"]
        folder = out / name
        folder.mkdir(exist_ok=True)
        (folder / "SKILL.md").write_text(_skill_md(name, matched), encoding="utf-8")


def _skill_md(name: str, caps: list[dict[str, Any]]) -> str:
    lines = [
        "---",
        f"name: {name}",
        f"description: Operating contract compiled from observed {name} capabilities.",
        "---",
        "",
        f"# {name}",
        "",
        "## Preconditions",
        "",
        "- Repository has been analyzed.",
        "- Capability exists in capability-map.json.",
        "- Command is allowlisted.",
        "- Unknown capabilities are UNAVAILABLE.",
        "",
        "## Observed operations",
        "",
    ]
    if not caps:
        lines.append("- None observed. Fail closed.")
    else:
        for cap in caps[:24]:
            lines.append(f"- `{cap['id']}` ({cap['kind']}, {cap['approval']})")
    lines.extend(
        [
            "",
            "## Procedure",
            "",
            "1. Read current repository state.",
            "2. Select only an observed capability.",
            "3. Execute the observed command or refuse.",
            "4. Capture stdout, stderr, and exit code.",
            "5. Record produced artifacts.",
            "",
            "## Success",
            "",
            "Command exits 0 and expected artifacts exist. Evidence is complete.",
            "",
            "## Prohibited",
            "",
            "- Do not invent commands.",
            "- Do not install undeclared software.",
            "- Do not suppress failed tests.",
            "- Do not report success without execution evidence.",
            "- Do not treat documentation as observation.",
            "",
        ]
    )
    return "\n".join(lines)
