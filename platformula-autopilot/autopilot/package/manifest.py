from __future__ import annotations

import json
from pathlib import Path


def write_manifest(root: Path, payload: dict) -> Path:
    path = root / "MANIFEST.json"
    path.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    return path
