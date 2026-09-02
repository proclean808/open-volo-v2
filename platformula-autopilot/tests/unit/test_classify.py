import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from autopilot.ir.capability import classify, infer_kind

def test_unknown_fails_closed():
    kind = infer_kind("fnord_xyz")
    assert kind == "UNKNOWN"
    risk, approval, *_ = classify(kind)
    assert approval in ("BLOCKED", "UNKNOWN")
    assert approval != "SAFE"

def test_delete_is_destructive():
    assert infer_kind("delete_repo") == "DESTRUCTIVE"
