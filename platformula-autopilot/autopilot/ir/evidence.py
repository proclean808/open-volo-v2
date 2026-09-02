"""Evidence records. A digest never substitutes for a test."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any


@dataclass
class Evidence:
    kind: str
    path: str
    sha256: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)
