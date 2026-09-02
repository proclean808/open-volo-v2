from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Policy:
    name: str
    mode: str
    mutate_target: bool
    allow_builder: bool
    allow_verifier: bool
    allow_compile_out: bool
    fail_closed: bool
    description: str


def _parse_simple_yaml(text: str) -> dict[str, object]:
    out: dict[str, object] = {}
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or ":" not in line:
            continue
        key, value = line.split(":", 1)
        value = value.strip().strip('"').strip("'")
        low = value.lower()
        if low in ("true", "false"):
            out[key.strip()] = low == "true"
        else:
            out[key.strip()] = value
    return out


_FALLBACK = {
    "read-only": Policy(
        name="read-only",
        mode="ADVISORY",
        mutate_target=False,
        allow_builder=False,
        allow_verifier=False,
        allow_compile_out=True,
        fail_closed=True,
        description="Analyzer only. Never mutate the target tree.",
    ),
    "default": Policy(
        name="default",
        mode="BOUNDED",
        mutate_target=False,
        allow_builder=False,
        allow_verifier=False,
        allow_compile_out=True,
        fail_closed=True,
        description="Default fail-closed. Builder locked until Analyzer gate passes.",
    ),
    "build": Policy(
        name="build",
        mode="BOUNDED",
        mutate_target=False,
        allow_builder=True,
        allow_verifier=False,
        allow_compile_out=True,
        fail_closed=True,
        description="α Builder candidate workspaces only. Canonical tree is read-only.",
    ),
    "verify": Policy(
        name="verify",
        mode="FULL",
        mutate_target=False,
        allow_builder=False,
        allow_verifier=True,
        allow_compile_out=True,
        fail_closed=True,
        description="β Verifier isolation. No merge authority.",
    ),
    "release": Policy(
        name="release",
        mode="FULL",
        mutate_target=False,
        allow_builder=False,
        allow_verifier=True,
        allow_compile_out=True,
        fail_closed=True,
        description="Package only after Logic Lattice ACCEPT.",
    ),
}


def load_policy(name: str, root: Path | None = None) -> Policy:
    key = (name or "read-only").strip().lower()
    base = _FALLBACK.get(key, _FALLBACK["read-only"])
    if root is None:
        root = Path(__file__).resolve().parents[2] / "policies"
    path = root / f"{key}.yaml"
    if not path.is_file():
        return base
    data = _parse_simple_yaml(path.read_text(encoding="utf-8"))
    return Policy(
        name=str(data.get("name", base.name)),
        mode=str(data.get("mode", base.mode)),
        mutate_target=bool(data.get("mutate_target", base.mutate_target)),
        allow_builder=bool(data.get("allow_builder", base.allow_builder)),
        allow_verifier=bool(data.get("allow_verifier", base.allow_verifier)),
        allow_compile_out=bool(data.get("allow_compile_out", base.allow_compile_out)),
        fail_closed=bool(data.get("fail_closed", True)),
        description=str(data.get("description", base.description)),
    )
