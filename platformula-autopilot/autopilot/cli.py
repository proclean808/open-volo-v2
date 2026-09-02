from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from autopilot import IR_VERSION, __version__
from autopilot.analyze.repository import analyze_repository
from autopilot.compile.manifests import compile_from_map
from autopilot.ir.policy import load_policy

LOCKED = (
    "LOCKED. Analyzer MVP is the current acceptance gate. "
    "α Builder / β Verifier / DriveChain / assimilate stay fail-closed "
    "until Capability IR v0.1 is frozen."
)


def _print_report(report: dict) -> None:
    gate = report.get("gate", {})
    summary = report.get("summary", {})
    print("PLATFORMULA.ONE AUTOPILOT")
    print()
    print(f"SCAFFOLDING        {gate.get('scaffolding', 'FAIL')}")
    print(f"TARGET DISCOVERY   {gate.get('target_discovery', 'FAIL')}")
    print(f"READ-ONLY POLICY   {gate.get('read_only_policy', 'FAIL')}")
    print(f"REPOSITORY SCAN    {gate.get('repository_scan', 'FAIL')}")
    print(f"CAPABILITY IR      {gate.get('capability_ir', 'FAIL')}")
    print(f"JSON VALIDATION    {gate.get('json_validation', 'FAIL')}")
    print(f"TARGET MUTATIONS   {gate.get('target_mutations', '?')}")
    print(f"CAPABILITIES       {summary.get('total', 0)}")
    print()
    print("VERDICT")
    print(gate.get("verdict", "REJECT"))


def cmd_analyze(args: argparse.Namespace) -> int:
    report = analyze_repository(args.target, args.policy)
    if args.json:
        json.dump(report, sys.stdout, indent=2, sort_keys=True)
        sys.stdout.write("\n")
    else:
        _print_report(report)
    if args.out:
        Path(args.out).write_text(
            json.dumps(report, indent=2, sort_keys=True) + "\n",
            encoding="utf-8",
        )
    return 0 if report.get("gate", {}).get("verdict") == "BASELINE ESTABLISHED" else 2


def cmd_capabilities(args: argparse.Namespace) -> int:
    report = analyze_repository(args.target, args.policy)
    for cap in report.get("capabilities", []):
        print(f"{cap['id']:40} {cap['kind']:12} {cap['approval']:20} {cap['source'].get('file', '')}")
    print(f"\n{report['summary']['total']} capabilities  IR v{IR_VERSION}")
    return 0


def cmd_compile(args: argparse.Namespace) -> int:
    policy = load_policy(args.policy)
    if not policy.allow_compile_out:
        print("compile refused by policy", file=sys.stderr)
        return 3
    report = analyze_repository(args.target, args.policy)
    out = Path(args.out).resolve()
    target = Path(args.target).resolve()
    try:
        out.relative_to(target)
        # compile output inside target is a mutation — fail closed
        print("compile output must not be inside the target repository", file=sys.stderr)
        return 3
    except ValueError:
        pass
    compile_from_map(report, out)
    print(f"compiled {report['summary']['total']} capabilities -> {out}")
    return 0


def cmd_locked(_args: argparse.Namespace) -> int:
    print(LOCKED, file=sys.stderr)
    return 4


def cmd_status(_args: argparse.Namespace) -> int:
    print(json.dumps({
        "name": "platformula-autopilot",
        "version": __version__,
        "ir": IR_VERSION,
        "analyzer": "enabled",
        "compiler": "enabled",
        "builder": "LOCKED",
        "verifier": "LOCKED",
        "lattice": "LOCKED",
        "assimilate": "LOCKED",
        "fail_closed": True,
    }, indent=2))
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="autopilot")
    parser.add_argument("--version", action="version", version=f"%(prog)s {__version__}")
    sub = parser.add_subparsers(dest="command", required=True)

    analyze = sub.add_parser("analyze", help="Read-only repository inspection")
    analyze.add_argument("target")
    analyze.add_argument("--policy", default="read-only")
    analyze.add_argument("--json", action="store_true")
    analyze.add_argument("--out")
    analyze.set_defaults(func=cmd_analyze)

    caps = sub.add_parser("capabilities", help="List discovered capabilities")
    caps.add_argument("target")
    caps.add_argument("--policy", default="read-only")
    caps.set_defaults(func=cmd_capabilities)

    compile_p = sub.add_parser("compile", help="Emit plugin/skill/MCP contracts from IR")
    compile_p.add_argument("target")
    compile_p.add_argument("--policy", default="read-only")
    compile_p.add_argument("--out", default="dist")
    compile_p.set_defaults(func=cmd_compile)

    for name, help_ in (
        ("build", "α Builder — locked"),
        ("verify", "β Verifier — locked"),
        ("run", "Guarded α/β workflow — locked"),
        ("assimilate", "Donor ingestion — locked"),
    ):
        p = sub.add_parser(name, help=help_)
        p.add_argument("target", nargs="?")
        p.add_argument("--task")
        p.set_defaults(func=cmd_locked)

    pack = sub.add_parser("package", help="Deterministic package of compiled dist")
    pack.add_argument("target", nargs="?", default="dist")
    pack.set_defaults(func=lambda a: _package(a))

    status = sub.add_parser("status")
    status.set_defaults(func=cmd_status)
    return parser


def _package(args: argparse.Namespace) -> int:
    from autopilot.package.deterministic_zip import pack_dir

    src = Path(args.target)
    if not src.is_dir():
        print("nothing to package — compile first", file=sys.stderr)
        return 2
    archive = pack_dir(src, src.parent / "autopilot-package.zip")
    print(archive)
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    return int(args.func(args))


if __name__ == "__main__":
    raise SystemExit(main())
