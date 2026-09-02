from __future__ import annotations

import json
from pathlib import Path


def analyze_dependencies(root: Path) -> dict[str, list[str]]:
    found: dict[str, list[str]] = {"python": [], "node": [], "env": []}
    pkg = root / "package.json"
    if pkg.is_file():
        try:
            data = json.loads(pkg.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            data = {}
        deps = {}
        if isinstance(data.get("dependencies"), dict):
            deps.update(data["dependencies"])
        if isinstance(data.get("devDependencies"), dict):
            deps.update(data["devDependencies"])
        found["node"] = sorted(deps)[:80]
    req = root / "requirements.txt"
    if req.is_file():
        names = []
        for line in req.read_text(encoding="utf-8", errors="replace").splitlines():
            line = line.strip()
            if line and not line.startswith("#"):
                names.append(line.split("==")[0].split(">=")[0].strip())
        found["python"] = names[:80]
    pyproject = root / "pyproject.toml"
    if pyproject.is_file() and not found["python"]:
        found["python"] = ["pyproject.toml"]
    env_names: set[str] = set()
    for envf in (root / ".env.example", root / ".env.sample"):
        if envf.is_file():
            for line in envf.read_text(encoding="utf-8", errors="replace").splitlines():
                if line and not line.startswith("#") and "=" in line:
                    env_names.add(line.split("=", 1)[0].strip())
    found["env"] = sorted(env_names)
    return found
