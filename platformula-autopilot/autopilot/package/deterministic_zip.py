from __future__ import annotations

import hashlib
import json
import zipfile
from pathlib import Path


def _sha256(path: Path) -> str:
    h = hashlib.sha256()
    h.update(path.read_bytes())
    return h.hexdigest()


def pack_dir(src: Path, dest: Path) -> str:
    src = src.resolve()
    files = sorted(p for p in src.rglob("*") if p.is_file())
    sums = []
    dest.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for path in files:
            rel = str(path.relative_to(src)).replace("\\", "/")
            digest = _sha256(path)
            sums.append(f"{digest}  {rel}")
            info = zipfile.ZipInfo(rel)
            info.date_time = (1980, 1, 1, 0, 0, 0)
            info.external_attr = 0o644 << 16
            zf.writestr(info, path.read_bytes())
        sums_body = "\n".join(sums) + "\n"
        info = zipfile.ZipInfo("SHA256SUMS")
        info.date_time = (1980, 1, 1, 0, 0, 0)
        info.external_attr = 0o644 << 16
        zf.writestr(info, sums_body)
        provenance = json.dumps(
            {"files": len(files), "algorithm": "sha256", "normalized": True},
            sort_keys=True,
        )
        info = zipfile.ZipInfo("PROVENANCE.json")
        info.date_time = (1980, 1, 1, 0, 0, 0)
        zf.writestr(info, provenance + "\n")
    (src / "SHA256SUMS").write_text("\n".join(sums) + "\n", encoding="utf-8")
    return str(dest)
