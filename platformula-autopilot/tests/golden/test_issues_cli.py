from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from autopilot.analyze.repository import analyze_repository
from autopilot.compile.manifests import compile_from_map

FIXTURE = ROOT / "tests/fixtures/issues_cli"


def test_analyzer_is_read_only_and_emits_ir(tmp_path):
    report = analyze_repository(FIXTURE, "read-only")
    assert report["gate"]["verdict"] == "BASELINE ESTABLISHED"
    assert report["gate"]["target_mutations"] == 0
    assert report["version"] == "0.1"
    assert report["summary"]["total"] > 0
    json.dumps(report)


def test_create_issue_requires_approval():
    report = analyze_repository(FIXTURE, "read-only")
    create = next(c for c in report["capabilities"] if c["source"].get("symbol") == "create_issue")
    assert create["side_effect"] is True
    assert create["approval"] == "APPROVAL_REQUIRED"
    assert create["kind"] != "UNKNOWN"


def test_delete_repo_blocked():
    report = analyze_repository(FIXTURE, "read-only")
    wipe = next(c for c in report["capabilities"] if c["source"].get("symbol") == "delete_repo")
    assert wipe["kind"] == "DESTRUCTIVE"
    assert wipe["approval"] == "BLOCKED"


def test_unknown_never_safe():
    report = analyze_repository(FIXTURE, "read-only")
    assert report["policy"]["fail_closed"] is True
    for cap in report["capabilities"]:
        if cap["kind"] == "UNKNOWN":
            assert cap["approval"] != "SAFE"


def test_compile_emits_plugin(tmp_path):
    report = analyze_repository(FIXTURE, "read-only")
    out = tmp_path / "dist"
    compile_from_map(report, out)
    plugin = json.loads((out / ".codex-plugin/plugin.json").read_text())
    assert plugin["fail_closed"] is True
    assert (out / "capability-map.json").is_file()
    assert (out / "AGENTS.md").is_file()
