"""Action IR — a capability invocation bound to evidence."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any


@dataclass
class Action:
    capability_id: str
    status: str
    evidence: list[str]

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)
