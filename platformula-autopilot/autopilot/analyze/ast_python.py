from __future__ import annotations

import ast
from pathlib import Path

from autopilot.ir.capability import Capability, classify, infer_kind, slug_id

_NET = {"requests", "httpx", "urllib", "aiohttp"}
_SUB = {"subprocess", "os.system", "os.popen", "asyncio.create_subprocess"}


def analyze_python(path: Path, rel: str, policy: str) -> list[Capability]:
    try:
        tree = ast.parse(path.read_text(encoding="utf-8", errors="replace"), filename=rel)
    except SyntaxError:
        return []

    caps: list[Capability] = []
    for node in ast.walk(tree):
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
            if node.name.startswith("_"):
                continue
            extra = _hints(node)
            kind = infer_kind(node.name, extra)
            risk, approval, side, reversible, evidence = classify(kind, policy)
            inputs = {
                a.arg: "any"
                for a in node.args.args
                if a.arg not in {"self", "cls"}
            }
            caps.append(
                Capability(
                    id=slug_id("py", Path(rel).stem, node.name),
                    name=node.name,
                    source={"file": rel, "symbol": node.name, "lang": "python"},
                    kind=kind,
                    risk=risk,
                    approval=approval,
                    side_effect=side,
                    reversible=reversible,
                    inputs=inputs,
                    evidence_required=evidence,
                )
            )
    return caps


def _hints(fn: ast.AST) -> str:
    blob: list[str] = []
    for child in ast.walk(fn):
        if isinstance(child, ast.Call):
            blob.append(_call_name(child.func))
        if isinstance(child, ast.Attribute):
            blob.append(child.attr)
        if isinstance(child, ast.Name):
            blob.append(child.id)
        if isinstance(child, ast.Constant) and isinstance(child.value, str):
            blob.append(child.value[:80])
    text = " ".join(blob).lower()
    flags = []
    if any(n in text for n in _NET):
        flags.append("network fetch")
    if any(n in text for n in _SUB):
        flags.append("exec subprocess")
    if "open(" in text or "write" in text:
        flags.append("write")
    if "unlink" in text or "remove" in text:
        flags.append("delete")
    return " ".join(flags)


def _call_name(func: ast.AST) -> str:
    if isinstance(func, ast.Name):
        return func.id
    if isinstance(func, ast.Attribute):
        return func.attr
    return ""
