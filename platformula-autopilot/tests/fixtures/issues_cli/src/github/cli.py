import argparse
from github.issues import list_issues, create_issue, close_issue, delete_repo

def main() -> None:
    parser = argparse.ArgumentParser(prog="issues")
    sub = parser.add_subparsers(dest="cmd")
    sub.add_parser("list")
    sub.add_parser("create")
    sub.add_parser("close")
    sub.add_parser("delete-repo")
    args = parser.parse_args()
    if args.cmd == "list":
        list_issues("acme/app")
    elif args.cmd == "create":
        create_issue("acme/app", "title", "body")
    elif args.cmd == "close":
        close_issue("acme/app", 1)
    elif args.cmd == "delete-repo":
        delete_repo("acme/app")
