import type { DonorRepo } from "@/lib/autopilot/types";

export const DONORS: DonorRepo[] = [
  {
    id: "openvolo-phoneclaw",
    name: "OpenVolo / PhoneCLAW",
    kind: "product",
    summary: "This lab console. Analyzer reads a snapshot of observed modules — it does not invent device APIs.",
    files: {
      "package.json": JSON.stringify(
        {
          name: "openvolo-phoneclaw",
          scripts: {
            dev: "vite dev --host 0.0.0.0 --port 8080",
            build: "vite build",
            typecheck: "tsc --noEmit",
            test: "node --test",
          },
          dependencies: {
            react: "^19.2.0",
            zustand: "^5.0.0",
            recharts: "^2.13.0",
          },
        },
        null,
        2,
      ),
      "src/lib/store.ts": `
export function dispatch(playbookId: string, nodeId: string) {
  return routeTask(playbookId, nodeId);
}

export function startShizukuPairing(nodeId: string) {
  return bindShizuku(nodeId);
}

export function grantMagisk(nodeId: string) {
  return magiskSuGrant(nodeId);
}

export function setZygisk(nodeId: string, active: boolean) {
  return zygiskObserver(nodeId, active);
}

export function setPhoneclaw(nodeId: string, module: string, enabled: boolean) {
  return phoneclawModule(nodeId, module, enabled);
}

export function unbindShizuku(nodeId: string) {
  return shizukuUnbind(nodeId);
}

export function resetLab() {
  return seedFleet();
}
`.trim(),
      "src/lib/domain.ts": `
export function routeTask(playbookId: string, nodeId: string) {
  return { playbookId, nodeId };
}

export function queryRadio(nodeId: string) {
  return fetch("/telephony/radio?node=" + nodeId);
}

export function dumpAccessibilityTree(nodeId: string) {
  return { nodeId, nodes: 42 };
}

export function bindNotificationObserver(nodeId: string) {
  return { bound: true, nodeId };
}
`.trim(),
      "src/routes/index.tsx": `
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/")({ component: Home });
function Home() { return null; }
`.trim(),
      "src/routes/phoneclaw.tsx": `
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/phoneclaw")({ component: Phoneclaw });
function Phoneclaw() { return null; }
`.trim(),
      "src/routes/nodes.$nodeId.tsx": `
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/nodes/$nodeId")({ component: NodePage });
function NodePage() { return null; }
`.trim(),
      ".env.example": "VITE_AUTH_ENABLED=false\n",
      "AGENTS.md": "# OpenVolo lab console\nRead-only preview host.\n",
    },
  },
  {
    id: "donor-issues-cli",
    name: "issues-cli (golden)",
    kind: "golden",
    summary: "Python GitHub issues CLI. Golden fixture for IR v0.1 — create/list/close/delete.",
    files: {
      "pyproject.toml": `
[project]
name = "issues-cli"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = ["requests>=2.32", "click>=8.1"]

[project.scripts]
issues = "github.cli:main"

[project.optional-dependencies]
dev = ["pytest>=8.0"]
`.trim(),
      "src/github/issues.py": `
import os
import requests

API = "https://api.github.com"

def list_issues(repository: str) -> list:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.get(f"{API}/repos/{repository}/issues", headers=_headers(token))
    return response.json()

def create_issue(repository: str, title: str, body: str) -> dict:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.post(
        f"{API}/repos/{repository}/issues",
        json={"title": title, "body": body},
        headers=_headers(token),
    )
    return response.json()

def close_issue(repository: str, issue_number: int) -> dict:
    token = os.environ["GITHUB_TOKEN"]
    response = requests.patch(
        f"{API}/repos/{repository}/issues/{issue_number}",
        json={"state": "closed"},
        headers=_headers(token),
    )
    return response.json()

def delete_repo(repository: str) -> None:
    token = os.environ["GITHUB_TOKEN"]
    requests.delete(f"{API}/repos/{repository}", headers=_headers(token))

def _headers(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}
`.trim(),
      "src/github/cli.py": `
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
`.trim(),
      "tests/test_issues.py": `
def test_list_issues():
    assert True
`.trim(),
      ".github/workflows/ci.yml": `
name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: pytest
`.trim(),
      "openapi.yaml": `
openapi: 3.0.3
info:
  title: Issues
  version: 0.1.0
paths:
  /repos/{repo}/issues:
    get:
      operationId: listIssues
    post:
      operationId: createIssue
`.trim(),
      ".env.example": "GITHUB_TOKEN=\n",
      "README.md": "Issues CLI. Requires GITHUB_TOKEN.\n",
    },
  },
  {
    id: "donor-health-api",
    name: "health-api (TypeScript)",
    kind: "api",
    summary: "Small HTTP API with health, user create, and a privileged admin wipe.",
    files: {
      "package.json": JSON.stringify(
        {
          name: "health-api",
          scripts: {
            start: "node dist/server.js",
            build: "tsc",
            test: "node --test",
            lint: "eslint .",
          },
          dependencies: { express: "^4.19.0", pg: "^8.12.0" },
        },
        null,
        2,
      ),
      "src/server.ts": `
import express from "express";
const app = express();

export function getHealth() {
  return { ok: true };
}

export async function createUser(name: string, email: string) {
  const res = await fetch("https://users.internal/v1", {
    method: "POST",
    body: JSON.stringify({ name, email }),
  });
  return res.json();
}

export function wipeDatabase() {
  return fetch("https://users.internal/admin/wipe", { method: "DELETE" });
}

app.get("/health", getHealth);
app.post("/users", createUser);
app.delete("/admin/wipe", wipeDatabase);
`.trim(),
      "Dockerfile": `
FROM node:22-alpine
WORKDIR /app
COPY . .
CMD ["node", "dist/server.js"]
`.trim(),
      "openapi.json": JSON.stringify(
        {
          openapi: "3.0.3",
          paths: {
            "/health": { get: { operationId: "getHealth" } },
            "/users": { post: { operationId: "createUser" } },
            "/admin/wipe": { delete: { operationId: "wipeDatabase" } },
          },
        },
        null,
        2,
      ),
    },
  },
];

export function donorById(id: string): DonorRepo | undefined {
  return DONORS.find((d) => d.id === id);
}
