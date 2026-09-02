from __future__ import annotations

from datetime import datetime, timezone


def provenance(source: str) -> dict[str, str]:
    return {
        "source": source,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "builder": "platformula-autopilot",
        "note": "TESTS PROVE BEHAVIOR. HASHES PROVE IDENTITY.",
    }
