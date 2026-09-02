from __future__ import annotations

from dataclasses import asdict, dataclass, field
from typing import Any

KINDS = (
    "READ",
    "WRITE",
    "EXECUTE",
    "NETWORK",
    "AUTH",
    "FINANCIAL",
    "DEVICE",
    "DESTRUCTIVE",
    "PRIVILEGED",
    "UNKNOWN",
)

APPROVALS = ("SAFE", "APPROVAL_REQUIRED", "BLOCKED", "UNKNOWN")

_WRITE = ("create", "update", "save", "write", "insert", "patch", "put", "post", "set")
_READ = ("get", "list", "read", "fetch", "find", "query", "show", "dump", "inspect")
_DESTROY = ("delete", "remove", "drop", "destroy", "unlink", "rm", "truncate", "wipe")
_EXEC = ("run", "exec", "spawn", "compile", "build", "deploy", "migrate")
_AUTH = ("login", "oauth", "token", "password", "secret", "credential", "session")
_NET = ("http", "fetch", "axios", "request", "socket", "webhook")
_FIN = ("payment", "stripe", "charge", "invoice", "billing")
_DEV = ("adb", "telephony", "accessibility", "termux", "shizuku", "tasker")
_PRIV = ("magisk", "zygisk", "root", "sudo", "su ", "privileged", "kernel")


@dataclass
class Capability:
    id: str
    name: str
    source: dict[str, str]
    kind: str
    risk: str
    approval: str
    side_effect: bool
    reversible: bool
    observed: bool = True
    inputs: dict[str, str] = field(default_factory=dict)
    outputs: dict[str, str] = field(default_factory=dict)
    evidence_required: list[str] = field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def slug_id(*parts: str) -> str:
    raw = ".".join(p.strip().lower().replace(" ", "_") for p in parts if p)
    cleaned = []
    for ch in raw:
        if ch.isalnum() or ch in "._-":
            cleaned.append(ch)
        else:
            cleaned.append("_")
    return "".join(cleaned).strip("._-") or "unknown.capability"


def _hay(text: str) -> str:
    return " ".join(text.lower().replace("/", " ").replace(".", " ").split())


def infer_kind(name: str, extra: str = "") -> str:
    h = _hay(f"{name} {extra}")
    if any(k in h for k in _PRIV):
        return "PRIVILEGED"
    if any(k in h for k in _DESTROY):
        return "DESTRUCTIVE"
    if any(k in h for k in _FIN):
        return "FINANCIAL"
    if any(k in h for k in _DEV):
        return "DEVICE"
    if any(k in h for k in _AUTH):
        return "AUTH"
    if any(k in h for k in _NET):
        return "NETWORK"
    if any(k in h for k in _EXEC):
        return "EXECUTE"
    if any(k in h for k in _WRITE):
        return "WRITE"
    if any(k in h for k in _READ):
        return "READ"
    return "UNKNOWN"


def classify(kind: str, policy_name: str = "read-only") -> tuple[str, str, bool, bool, list[str]]:
    """Return (risk, approval, side_effect, reversible, evidence). UNKNOWN fails closed."""
    if kind not in KINDS:
        kind = "UNKNOWN"

    side = kind not in ("READ",)
    reversible = kind in ("READ", "WRITE")
    evidence = ["TOOL_RESULT"]
    if kind in ("NETWORK", "AUTH", "FINANCIAL"):
        evidence.append("API_RESPONSE")
    if kind in ("EXECUTE", "DESTRUCTIVE", "PRIVILEGED"):
        evidence.extend(["EXIT_CODE", "ARTIFACT"])

    if kind == "UNKNOWN":
        return "unknown", "BLOCKED", True, False, ["OBSERVATION"]
    if kind == "READ":
        return "read", "SAFE", False, True, ["TOOL_RESULT"]
    if kind in ("DESTRUCTIVE", "PRIVILEGED", "FINANCIAL"):
        approval = "BLOCKED" if policy_name == "read-only" else "APPROVAL_REQUIRED"
        return "write", approval, True, False, evidence
    if kind in ("WRITE", "EXECUTE", "NETWORK", "AUTH", "DEVICE"):
        return "write" if kind != "NETWORK" else "network", "APPROVAL_REQUIRED", side, reversible, evidence
    return "unknown", "BLOCKED", True, False, ["OBSERVATION"]
