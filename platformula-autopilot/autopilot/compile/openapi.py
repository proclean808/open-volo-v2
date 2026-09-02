from __future__ import annotations

import json
from typing import Any


def render_openapi(report: dict[str, Any]) -> str:
    paths: dict[str, Any] = {}
    for cap in report.get("capabilities", []):
        if not str(cap.get("id", "")).startswith("route."):
            continue
        name = cap.get("name", "")
        parts = name.split(" ", 1)
        method = (parts[0] if parts else "GET").lower()
        route = parts[1] if len(parts) > 1 else f"/{cap['id']}"
        paths.setdefault(route, {})[method] = {
            "operationId": cap["id"],
            "summary": cap["name"],
            "x-kind": cap["kind"],
            "x-approval": cap["approval"],
            "responses": {"200": {"description": "observed"}},
        }
    payload = {
        "openapi": "3.1.0",
        "info": {
            "title": report.get("target", {}).get("name", "autopilot"),
            "version": report.get("version", "0.1"),
        },
        "paths": paths,
    }
    return json.dumps(payload, indent=2, sort_keys=True) + "\n"
