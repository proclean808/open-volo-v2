"""Resource IR — files, routes, env vars, and APIs observed in a repository."""

from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import Any


@dataclass
class Resource:
    kind: str
    locator: str
    observed: bool = True

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)
