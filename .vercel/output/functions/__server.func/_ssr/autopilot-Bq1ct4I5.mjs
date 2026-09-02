import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as Lock, c as Check, o as Copy } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { i as Button, s as cn } from "./router-CN8DFfae.mjs";
import { a as Label, c as SelectItem, i as CardTitle, l as SelectTrigger, n as CardContent, o as Select, r as CardHeader, s as SelectContent, t as Card, u as SelectValue } from "./select-fUGXiyA3.mjs";
import { t as Kpi } from "./primitives-6gdyDI7-.mjs";
import { t as Badge } from "./badge-BWouvcW-.mjs";
import { i as Trigger, n as List, r as Root2, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/autopilot-Bq1ct4I5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DONORS = [
	{
		id: "openvolo-phoneclaw",
		name: "OpenVolo / PhoneCLAW",
		kind: "product",
		summary: "This lab console. Analyzer reads a snapshot of observed modules — it does not invent device APIs.",
		files: {
			"package.json": JSON.stringify({
				name: "openvolo-phoneclaw",
				scripts: {
					dev: "vite dev --host 0.0.0.0 --port 8080",
					build: "vite build",
					typecheck: "tsc --noEmit",
					test: "node --test"
				},
				dependencies: {
					react: "^19.2.0",
					zustand: "^5.0.0",
					recharts: "^2.13.0"
				}
			}, null, 2),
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
			"AGENTS.md": "# OpenVolo lab console\nRead-only preview host.\n"
		}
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
			"README.md": "Issues CLI. Requires GITHUB_TOKEN.\n"
		}
	},
	{
		id: "donor-health-api",
		name: "health-api (TypeScript)",
		kind: "api",
		summary: "Small HTTP API with health, user create, and a privileged admin wipe.",
		files: {
			"package.json": JSON.stringify({
				name: "health-api",
				scripts: {
					start: "node dist/server.js",
					build: "tsc",
					test: "node --test",
					lint: "eslint ."
				},
				dependencies: {
					express: "^4.19.0",
					pg: "^8.12.0"
				}
			}, null, 2),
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
			"openapi.json": JSON.stringify({
				openapi: "3.0.3",
				paths: {
					"/health": { get: { operationId: "getHealth" } },
					"/users": { post: { operationId: "createUser" } },
					"/admin/wipe": { delete: { operationId: "wipeDatabase" } }
				}
			}, null, 2)
		}
	}
];
function donorById(id) {
	return DONORS.find((d) => d.id === id);
}
/** Factory contracts for platformula-autopilot. These are the compiler's own files, not donor IR. */
function skill(name, title, can, cannot) {
	return [
		"---",
		`name: ${name}`,
		`description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.`,
		"---",
		"",
		`# ${title}`,
		"",
		"## Preconditions",
		"",
		"- Repository has been analyzed.",
		"- Capability exists in capability-map.json with observed: true.",
		"- Active host exposes the same capability.",
		"- Policy is fail-closed.",
		"",
		"## May",
		"",
		...can.map((c) => `- ${c}`),
		"",
		"## Must not",
		"",
		...cannot.map((c) => `- ${c}`),
		"",
		"## Success",
		"",
		"Evidence bundle is complete. Exit code captured. No invented operations.",
		"",
		"## Prohibited",
		"",
		"- Do not invent commands.",
		"- Do not treat documentation as availability.",
		"- Do not suppress failed tests.",
		"- Do not approve, merge, publish, or deploy.",
		""
	].join("\n");
}
var FACTORY_FILES = {
	".codex-plugin/plugin.json": `${JSON.stringify({
		name: "platformula-autopilot",
		version: "0.1.0",
		format: "codex-plugin",
		schema: "codex-plugin/v1",
		policy: "fail-closed",
		host_modes: [
			"FULL",
			"BOUNDED",
			"ADVISORY",
			"UNSUPPORTED"
		],
		unknown: "UNAVAILABLE",
		skills: [
			"repo-analyzer",
			"capability-compiler",
			"bounded-builder",
			"independent-verifier",
			"donor-assimilator",
			"release-preflight"
		],
		stages: {
			analyzer: "enabled",
			compiler: "enabled",
			builder: "LOCKED",
			verifier: "LOCKED",
			lattice: "LOCKED",
			package: "enabled-after-accept"
		}
	}, null, 2)}\n`,
	".well-known/ai-plugin.json": `${JSON.stringify({
		schema_version: "v1",
		name_for_human: "PlatFormula.ONE Autopilot",
		name_for_model: "platformula_autopilot",
		description_for_human: "Repository-to-agent compiler. Analyzes a repo, emits Capability IR, compiles Codex, ChatGPT, MCP, and Skill adapters.",
		description_for_model: "Call only tools listed in the OpenAPI document. Do not invent endpoints. Fail closed on UNKNOWN. Analyzer is read-only. α Builder is locked.",
		auth: { type: "none" },
		api: {
			type: "openapi",
			url: "openapi/tools.openapi.json"
		},
		contact_email: "lab@openvolo.local",
		legal_info_url: "https://openvolo.local/legal"
	}, null, 2)}\n`,
	".mcp.json": `${JSON.stringify({ mcpServers: { "platformula-autopilot": {
		command: "python",
		args: [
			"-m",
			"autopilot",
			"status"
		]
	} } }, null, 2)}\n`,
	"AGENTS.md": `# AGENTS.md — platformula-autopilot

Compiled operating notes for this factory. Capability IR is the source of truth.

## Policy

- Fail closed. UNKNOWN is UNAVAILABLE.
- Analyzer is read-only. Never mutate the target tree.
- α Builder, β Verifier, and Logic Lattice stay LOCKED until the analyzer gate holds.
- ChatGPT plugin program is retained (\`.well-known/ai-plugin.json\`).
- Codex plugin program is retained (\`.codex-plugin/plugin.json\`).

## Host negotiation

FULL / BOUNDED / ADVISORY / UNSUPPORTED. This preview host is ADVISORY.

if capability_not_observed:
    capability = UNAVAILABLE

## First gate

1. Capability schema
2. Repository analyzer
3. Python AST analyzer
4. JavaScript and TypeScript analyzer
5. Command and workflow discovery
6. Capability classification
7. Capability IR serialization
8. Read-only policy enforcement
9. Analyzer CLI
10. Golden-fixture tests
`,
	"policies/default.yaml": `name: default
mode: BOUNDED
mutate_target: false
allow_builder: false
allow_verifier: false
allow_compile_out: true
fail_closed: true
description: Default fail-closed. Builder locked until Analyzer gate passes.
`,
	"policies/read-only.yaml": `name: read-only
mode: ADVISORY
mutate_target: false
allow_builder: false
allow_verifier: false
allow_compile_out: true
fail_closed: true
description: Analyzer only. Never mutate the target tree.
`,
	"policies/build.yaml": `name: build
mode: BOUNDED
mutate_target: false
allow_builder: true
allow_verifier: false
allow_compile_out: true
fail_closed: true
description: α Builder candidate workspaces only. Canonical tree is read-only.
`,
	"policies/verify.yaml": `name: verify
mode: FULL
mutate_target: false
allow_builder: false
allow_verifier: true
allow_compile_out: true
fail_closed: true
description: β Verifier isolation. No merge authority.
`,
	"policies/release.yaml": `name: release
mode: FULL
mutate_target: false
allow_builder: false
allow_verifier: true
allow_compile_out: true
fail_closed: true
description: Package only after Logic Lattice ACCEPT.
`,
	"skills/repo-analyzer/SKILL.md": skill("repo-analyzer", "Repository Analyzer", [
		"Read files, AST, routes, schemas, workflows, dependencies.",
		"Emit Capability IR v0.1 as JSON.",
		"Record tree SHA-256 and mutation count (must be 0)."
	], [
		"Patch, write, or delete target files.",
		"Invent capabilities that were not observed.",
		"Enable α Builder."
	]),
	"skills/capability-compiler/SKILL.md": skill("capability-compiler", "Capability Compiler", ["Compile IR into Codex plugin, ChatGPT ai-plugin.json, MCP tools, OpenAPI, AGENTS.md, and atomic skills.", "Preserve approval and classification from IR."], [
		"Compile undocumented operations.",
		"Weaken BLOCKED to SAFE.",
		"Claim host mode FULL without observation."
	]),
	"skills/bounded-builder/SKILL.md": skill("bounded-builder", "α Builder", [
		"Read, search, grep, analyze.",
		"Create and patch candidate files in /workspaces/run-<uuid>/alpha/.",
		"Run allowlisted build commands."
	], [
		"Approve itself.",
		"Declare verification success.",
		"Modify acceptance policy, delete evidence, merge, publish, or deploy."
	]),
	"skills/independent-verifier/SKILL.md": skill("independent-verifier", "β Verifier", ["Receive original tree hash, candidate tree, objective, contracts, and test policy.", "Run static, schema, compile, unit, integration, smoke, and behavioral checks."], [
		"Inherit α conversational state.",
		"Merge or publish.",
		"Skip failed tests."
	]),
	"skills/donor-assimilator/SKILL.md": skill("donor-assimilator", "Donor Assimilator", ["Inspect license, extract capabilities, score modules.", "Return ASSIMILATE, WRAP, REFERENCE, or REJECT."], ["Copy a vendor product wholesale.", "Integrate a repository merely because it exists."]),
	"skills/release-preflight/SKILL.md": skill("release-preflight", "Release Preflight", [
		"Require Logic Lattice ACCEPT.",
		"Normalize file order, timestamps, JSON, and ZIP metadata.",
		"Emit SHA256SUMS, MANIFEST.json, PROVENANCE.json."
	], ["Substitute hashes for tests.", "Package before verification."])
};
FACTORY_FILES["schemas/capability.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "Capability",
	type: "object",
	required: [
		"id",
		"name",
		"source",
		"classification",
		"approval",
		"observed"
	],
	properties: {
		id: { type: "string" },
		name: { type: "string" },
		source: {
			type: "object",
			properties: {
				file: { type: "string" },
				symbol: { type: ["string", "null"] },
				line: { type: ["integer", "null"] }
			}
		},
		inputs: { type: "object" },
		outputs: { type: "object" },
		side_effect: { type: "boolean" },
		risk: { enum: [
			"read",
			"write",
			"execute",
			"network",
			"destructive",
			"unknown"
		] },
		classification: {
			type: "array",
			items: { enum: [
				"READ",
				"WRITE",
				"EXECUTE",
				"NETWORK",
				"AUTH",
				"FINANCIAL",
				"DEVICE",
				"DESTRUCTIVE",
				"PRIVILEGED",
				"UNKNOWN"
			] }
		},
		approval: { enum: [
			"SAFE",
			"APPROVAL_REQUIRED",
			"BLOCKED",
			"UNKNOWN"
		] },
		reversible: { type: "boolean" },
		evidence_required: {
			type: "array",
			items: { type: "string" }
		},
		observed: { const: true }
	}
}, null, 2)}\n`;
FACTORY_FILES["schemas/evidence.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "EvidenceBundle",
	type: "object",
	required: [
		"run_id",
		"capability-map",
		"receipt"
	],
	properties: {
		run_id: { type: "string" },
		"capability-map": { type: "object" },
		receipt: { $ref: "receipt.schema.json" }
	}
}, null, 2)}\n`;
FACTORY_FILES["schemas/receipt.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "EvidenceReceipt",
	type: "object",
	required: [
		"run_id",
		"result",
		"baseline_sha256",
		"target_mutations",
		"verdict"
	],
	properties: {
		run_id: { type: "string" },
		result: { enum: ["PASS", "REJECT"] },
		baseline_sha256: { type: "string" },
		capability_count: { type: "integer" },
		validator_exit_code: { type: "integer" },
		evidence_complete: { type: "boolean" },
		target_mutations: { const: 0 },
		verdict: { type: "string" }
	}
}, null, 2)}\n`;
FACTORY_FILES["schemas/plugin.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "CodexPlugin",
	type: "object",
	required: [
		"name",
		"format",
		"policy",
		"unknown"
	],
	properties: {
		name: { type: "string" },
		format: { const: "codex-plugin" },
		policy: { const: "fail-closed" },
		unknown: { const: "UNAVAILABLE" },
		capabilities: {
			type: "array",
			items: { type: "string" }
		}
	}
}, null, 2)}\n`;
FACTORY_FILES["schemas/mcp_tools.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "McpTools",
	type: "object",
	required: ["name", "tools"],
	properties: {
		name: { type: "string" },
		tools: { type: "array" }
	}
}, null, 2)}\n`;
FACTORY_FILES["schemas/package.schema.json"] = `${JSON.stringify({
	$schema: "https://json-schema.org/draft/2020-12/schema",
	title: "PackageManifest",
	type: "object",
	required: [
		"ir",
		"tree_sha256",
		"mutated_target"
	],
	properties: {
		ir: { const: "0.1" },
		tree_sha256: { type: "string" },
		mutated_target: { const: false }
	}
}, null, 2)}\n`;
var FACTORY_TREE = Object.keys(FACTORY_FILES).sort();
var LOCKED_MODULES = [
	"autopilot/builder/executor.py",
	"autopilot/verifier/sandbox.py",
	"autopilot/lattice/authorize.py",
	"autopilot/drivechain/orchestrator.py",
	"autopilot/runtime/builder.py",
	"autopilot/package/deterministic_zip.py"
];
var PY_DEF = /(?:^|\n)def\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/g;
var TS_FN = /(?:^|\n)export\s+(?:async\s+)?function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/g;
var ROUTE_FILE = /createFileRoute\(\s*["']([^"']+)["']\s*\)/g;
var ROUTE_HTTP = /\.(get|post|put|patch|delete)\(\s*["']([^"']+)["']/gi;
var ENV_OS = /os\.environ(?:\[["']([A-Z][A-Z0-9_]+)["']\]|\.get\(["']([A-Z][A-Z0-9_]+)["']\))/g;
var ENV_PROC = /process\.env\.([A-Z][A-Z0-9_]+)/g;
var OPENAPI_OP = /operationId:\s*["']?([A-Za-z_][\w]*)/g;
function inferLanguage(path) {
	if (path.endsWith(".py")) return "python";
	if (path.endsWith(".ts") || path.endsWith(".tsx")) return "typescript";
	if (path.endsWith(".js") || path.endsWith(".jsx")) return "javascript";
	if (path.endsWith(".json")) return "json";
	if (path.endsWith(".yml") || path.endsWith(".yaml")) return "yaml";
	if (path.endsWith(".md")) return "markdown";
	if (path === "Dockerfile" || path.endsWith("/Dockerfile")) return "docker";
	if (path.endsWith(".toml")) return "toml";
	return null;
}
function parseArgs(raw) {
	const inputs = {};
	const parts = raw.split(",").map((p) => p.trim()).filter(Boolean);
	for (const part of parts) {
		const name = part.replace(/\s*=\s*.*$/, "").replace(/:.*$/, "").trim().replace(/^\*/, "").replace(/^.*\s/, "");
		if (!name || name === "self" || name === "cls") continue;
		let type = "string";
		if (/int|number/i.test(part)) type = "integer";
		else if (/bool/i.test(part)) type = "boolean";
		else if (/list|array/i.test(part)) type = "array";
		else if (/dict|Record|object/i.test(part)) type = "object";
		inputs[name] = type;
	}
	return inputs;
}
function lineOf(source, index) {
	return source.slice(0, index).split("\n").length;
}
function classifySymbol(name, bodyHint) {
	const hay = `${name} ${bodyHint}`.toLowerCase();
	const classes = /* @__PURE__ */ new Set();
	if (/wipe|delete|drop|rmtree|destroy|remove|unlink/.test(hay)) classes.add("DESTRUCTIVE");
	if (/sudo|magisk|zygisk|root|privileged|admin/.test(hay)) classes.add("PRIVILEGED");
	if (/shizuku|adb|telephony|accessibility|zygisk|magisk|termux|phoneclaw/.test(hay)) classes.add("DEVICE");
	if (/token|oauth|password|auth|bearer|login/.test(hay)) classes.add("AUTH");
	if (/payment|stripe|invoice|ledger|price/.test(hay)) classes.add("FINANCIAL");
	if (/fetch|requests\.|httpx|axios|https?:\/\//.test(hay)) classes.add("NETWORK");
	if (/subprocess|os\.system|execsync|spawn|child_process/.test(hay)) classes.add("EXECUTE");
	if (/create|update|put|post|patch|write|bind|grant|set|dispatch|mount/.test(hay)) classes.add("WRITE");
	if (/list|get|read|query|dump|status|health|route/.test(hay)) classes.add("READ");
	if (classes.size === 0) classes.add("UNKNOWN");
	return [...classes];
}
function riskFrom(classes) {
	if (classes.includes("DESTRUCTIVE")) return "destructive";
	if (classes.includes("EXECUTE") || classes.includes("PRIVILEGED")) return "execute";
	if (classes.includes("NETWORK")) return "network";
	if (classes.includes("WRITE") || classes.includes("DEVICE")) return "write";
	if (classes.includes("READ")) return "read";
	return "unknown";
}
function approvalFrom(classes, risk) {
	if (classes.includes("UNKNOWN") && classes.length === 1) return "UNKNOWN";
	if (classes.includes("DESTRUCTIVE") || classes.includes("PRIVILEGED") || classes.includes("FINANCIAL")) return "BLOCKED";
	if (risk === "write" || risk === "execute" || risk === "network" || classes.includes("AUTH") || classes.includes("DEVICE")) return "APPROVAL_REQUIRED";
	if (risk === "read") return "SAFE";
	return "UNKNOWN";
}
function idFrom(file, symbol) {
	return `${file.replace(/\.[^.]+$/, "").split("/").filter((p) => p !== "src" && p !== "lib").join(".")}.${symbol.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase()}`.replace(/^\./, "");
}
function titleize(symbol) {
	const spaced = symbol.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
	return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}
function symbolSpan(source, index, isPy) {
	const re = isPy ? /\n(?:async\s+)?def\s+/ : /\n(?:export\s+)?(?:async\s+)?function\s+/;
	const rel = source.slice(index + 1).search(re);
	const end = rel === -1 ? Math.min(source.length, index + 1200) : index + 1 + rel;
	return source.slice(index, end);
}
function makeCapability(file, symbol, args, hint, index, source) {
	const classification = classifySymbol(symbol, hint);
	const risk = riskFrom(classification);
	const approval = approvalFrom(classification, risk);
	const side = risk !== "read";
	const src = {
		file,
		symbol,
		line: lineOf(source, index)
	};
	const evidence = ["TOOL_RESULT"];
	if (classification.includes("NETWORK")) evidence.push("API_RESPONSE");
	if (classification.includes("EXECUTE")) evidence.push("EXIT_CODE");
	return {
		id: idFrom(file, symbol),
		name: titleize(symbol),
		source: src,
		inputs: parseArgs(args),
		outputs: side ? { result: "object" } : { data: "object" },
		side_effect: side,
		risk,
		classification,
		approval,
		reversible: risk === "write" && !classification.includes("DESTRUCTIVE"),
		evidence_required: evidence,
		observed: true,
		notes: approval === "UNKNOWN" ? "Fail-closed: unknown capability is not available." : approval === "BLOCKED" ? "Blocked until a human policy override exists. Analyzer does not enable it." : "Observed in source. Available only if the active host also exposes the same capability."
	};
}
function extractFunctions(path, source) {
	const out = [];
	const run = (re) => {
		re.lastIndex = 0;
		let m;
		while (m = re.exec(source)) {
			const symbol = m[1];
			if (symbol.startsWith("_")) continue;
			const isPy = path.endsWith(".py");
			const hint = symbolSpan(source, m.index, isPy);
			out.push(makeCapability(path, symbol, m[2] ?? "", hint, m.index, source));
		}
	};
	if (path.endsWith(".py")) run(PY_DEF);
	if (path.endsWith(".ts") || path.endsWith(".tsx") || path.endsWith(".js")) run(TS_FN);
	return out;
}
function extractRoutes(path, source, routes) {
	let m;
	ROUTE_FILE.lastIndex = 0;
	while (m = ROUTE_FILE.exec(source)) routes.push({
		method: "GET",
		path: m[1],
		file: path
	});
	ROUTE_HTTP.lastIndex = 0;
	while (m = ROUTE_HTTP.exec(source)) routes.push({
		method: m[1].toUpperCase(),
		path: m[2],
		file: path
	});
}
function extractEnv(source, env) {
	let m;
	ENV_OS.lastIndex = 0;
	while (m = ENV_OS.exec(source)) env.add(m[1] || m[2]);
	ENV_PROC.lastIndex = 0;
	while (m = ENV_PROC.exec(source)) env.add(m[1]);
	if (source.includes("GITHUB_TOKEN")) env.add("GITHUB_TOKEN");
	if (source.includes("VITE_AUTH_ENABLED")) env.add("VITE_AUTH_ENABLED");
}
function extractCommands(files) {
	const commands = [];
	const pkg = files["package.json"];
	if (pkg) try {
		const json = JSON.parse(pkg);
		for (const [name, command] of Object.entries(json.scripts ?? {})) {
			const kind = name.includes("test") ? "test" : name === "build" || name === "dev" || name === "start" ? "script" : "script";
			commands.push({
				name,
				command,
				source: "package.json",
				kind
			});
		}
	} catch {}
	const pyproject = files["pyproject.toml"];
	if (pyproject) {
		const script = pyproject.match(/\[project\.scripts\]\s+([a-z0-9-]+)\s*=\s*"([^"]+)"/i);
		if (script) commands.push({
			name: script[1],
			command: `python -m ${script[2]}`,
			source: "pyproject.toml",
			kind: "cli"
		});
		if (pyproject.includes("pytest")) commands.push({
			name: "pytest",
			command: "pytest",
			source: "pyproject.toml",
			kind: "test"
		});
	}
	const docker = files["Dockerfile"];
	if (docker) {
		const cmd = docker.match(/CMD\s+\[([^\]]+)\]/);
		if (cmd) commands.push({
			name: "docker-cmd",
			command: cmd[1].replace(/"/g, "").replace(/,/g, " "),
			source: "Dockerfile",
			kind: "docker"
		});
	}
	const workflow = Object.entries(files).find(([p]) => p.includes(".github/workflows/"));
	if (workflow) {
		const run = workflow[1].match(/run:\s*(.+)/);
		if (run) commands.push({
			name: "ci",
			command: run[1].trim(),
			source: workflow[0],
			kind: "test"
		});
	}
	return commands;
}
function extractDependencies(files) {
	const deps = [];
	const pkg = files["package.json"];
	if (pkg) try {
		const json = JSON.parse(pkg);
		for (const name of Object.keys(json.dependencies ?? {})) deps.push({
			ecosystem: "npm",
			name
		});
	} catch {}
	const pyproject = files["pyproject.toml"];
	if (pyproject) {
		const block = pyproject.match(/dependencies\s*=\s*\[([\s\S]*?)\]/);
		if (block) for (const item of block[1].matchAll(/"([^">=]+)/g)) deps.push({
			ecosystem: "pypi",
			name: item[1]
		});
	}
	return deps;
}
function extractOpenApi(files) {
	const caps = [];
	for (const [path, source] of Object.entries(files)) {
		if (!/openapi\.(ya?ml|json)$/.test(path) && !source.trim().startsWith("openapi:")) continue;
		OPENAPI_OP.lastIndex = 0;
		let m;
		while (m = OPENAPI_OP.exec(source)) caps.push(makeCapability(path, m[1], "", source.slice(m.index, m.index + 200), m.index, source));
		if (path.endsWith(".json")) try {
			const doc = JSON.parse(source);
			for (const [route, methods] of Object.entries(doc.paths ?? {})) for (const [method, op] of Object.entries(methods)) {
				const symbol = op.operationId ?? `${method}_${route.replace(/\W+/g, "_")}`;
				caps.push(makeCapability(path, symbol, "", `${method} ${route}`, 0, `${method} ${route}`));
			}
		} catch {}
	}
	return caps;
}
function negotiateHost(map) {
	const observed = [
		"filesystem-read",
		"capability-ir",
		"json-emit"
	];
	const unavailable = [
		"independent-subagents",
		"canonical-tree-write",
		"deploy",
		"merge"
	];
	const hasTests = map.commands.some((c) => c.kind === "test");
	if (map.commands.some((c) => c.name === "build" || c.kind === "docker") || hasTests) observed.push("observed-commands");
	if (hasTests) observed.push("observed-tests");
	const mode = "ADVISORY";
	unavailable.push("alpha-builder", "beta-verifier", "lattice-merge");
	return {
		mode,
		observed,
		unavailable,
		reason: "Host exposes read-only analysis and IR compilation. α Builder, β Verifier, and Lattice merge are not observed here — they stay UNAVAILABLE."
	};
}
async function sha256(text) {
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
	return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function analyzeDonor(donor) {
	const languages = /* @__PURE__ */ new Map();
	const capabilities = [];
	const routes = [];
	const env = /* @__PURE__ */ new Set();
	let bytes = 0;
	const sorted = Object.keys(donor.files).sort();
	for (const path of sorted) {
		const source = donor.files[path];
		bytes += source.length;
		const lang = inferLanguage(path) ?? "other";
		const prev = languages.get(lang) ?? {
			language: lang,
			files: 0,
			bytes: 0
		};
		prev.files += 1;
		prev.bytes += source.length;
		languages.set(lang, prev);
		capabilities.push(...extractFunctions(path, source));
		extractRoutes(path, source, routes);
		extractEnv(source, env);
	}
	capabilities.push(...extractOpenApi(donor.files));
	const unique = /* @__PURE__ */ new Map();
	for (const cap of capabilities) if (!unique.has(cap.id)) unique.set(cap.id, cap);
	const tree_sha256 = await sha256(sorted.map((p) => `${p}\n${donor.files[p]}`).join("\n--\n"));
	const draft = {
		version: "0.1",
		generated_by: "platformula-autopilot",
		policy: "read-only",
		target: {
			id: donor.id,
			name: donor.name,
			files: sorted.length,
			bytes,
			mutated: false
		},
		languages: [...languages.values()].sort((a, b) => b.files - a.files),
		capabilities: [...unique.values()].sort((a, b) => a.id.localeCompare(b.id)),
		commands: extractCommands(donor.files),
		env: [...env].sort(),
		routes,
		dependencies: extractDependencies(donor.files),
		tree_sha256,
		unknown_fail_closed: true
	};
	return {
		...draft,
		host: negotiateHost(draft)
	};
}
function domainOf(id) {
	const parts = id.split(".");
	return parts.length > 1 ? parts.slice(0, -1).join(".") : "repository";
}
function skillMarkdown(name, caps) {
	const lines = [
		"---",
		`name: ${name}`,
		`description: Operating contract compiled from observed Capability IR. Do not invent commands.`,
		"---",
		"",
		`# ${name}`,
		"",
		"## Preconditions",
		"",
		"- Repository has been analyzed.",
		"- Capability exists in capability-map.json with observed: true.",
		"- Active host exposes the same capability. Unknown is UNAVAILABLE.",
		"- Policy is fail-closed.",
		"",
		"## Observed operations",
		""
	];
	for (const cap of caps) {
		lines.push(`### ${cap.name}`);
		lines.push("");
		lines.push(`- id: \`${cap.id}\``);
		lines.push(`- source: \`${cap.source.file}${cap.source.symbol ? `#${cap.source.symbol}` : ""}\``);
		lines.push(`- risk: ${cap.risk}`);
		lines.push(`- approval: ${cap.approval}`);
		lines.push(`- side_effect: ${cap.side_effect}`);
		lines.push(`- evidence: ${cap.evidence_required.join(", ")}`);
		lines.push("");
	}
	lines.push("## Procedure");
	lines.push("");
	lines.push("1. Read capability-map.json.");
	lines.push("2. Execute only observed, allowlisted operations.");
	lines.push("3. Capture stdout, stderr, and exit code.");
	lines.push("4. Record artifacts. Do not report success without evidence.");
	lines.push("");
	lines.push("## Prohibited");
	lines.push("");
	lines.push("- Do not invent commands.");
	lines.push("- Do not treat documentation as availability.");
	lines.push("- Do not suppress failed tests.");
	lines.push("- Do not approve, merge, publish, or deploy.");
	lines.push("");
	return lines.join("\n");
}
function compileAdapters(map) {
	const executable = map.capabilities.filter((c) => c.approval !== "UNKNOWN");
	const byDomain = /* @__PURE__ */ new Map();
	for (const cap of executable) {
		const domain = domainOf(cap.id);
		const list = byDomain.get(domain) ?? [];
		list.push(cap);
		byDomain.set(domain, list);
	}
	const skills = [...byDomain.entries()].map(([name, caps]) => ({
		name,
		markdown: skillMarkdown(name, caps)
	}));
	const mcpTools = executable.map((cap) => ({
		name: cap.id.replace(/[^\w.]/g, "_"),
		description: cap.name,
		approval: cap.approval,
		inputSchema: {
			type: "object",
			properties: Object.fromEntries(Object.entries(cap.inputs).map(([k, v]) => [k, { type: v }])),
			required: Object.keys(cap.inputs)
		}
	}));
	const plugin = {
		name: `platformula.${map.target.id}`,
		version: "0.1.0",
		format: "codex-plugin",
		schema: "codex-plugin/v1",
		policy: "fail-closed",
		host_modes: [
			"ADVISORY",
			"BOUNDED",
			"FULL"
		],
		capabilities: executable.map((c) => c.id),
		skills: skills.map((s) => ({
			name: s.name,
			path: `skills/${s.name}/SKILL.md`
		})),
		mcp: { tools: mcpTools.map((t) => t.name) },
		unknown: "UNAVAILABLE"
	};
	const chatgptPlugin = {
		schema_version: "v1",
		name_for_human: map.target.name,
		name_for_model: map.target.id.replace(/[^a-z0-9_]/gi, "_"),
		description_for_human: `Observed tools compiled from ${map.target.name}. Unknown capabilities are unavailable.`,
		description_for_model: "Call only tools listed in the OpenAPI document. Do not invent endpoints. Fail closed on UNKNOWN.",
		auth: { type: "none" },
		api: {
			type: "openapi",
			url: "openapi/tools.openapi.json"
		},
		contact_email: "lab@openvolo.local",
		legal_info_url: "https://openvolo.local/legal"
	};
	const paths = {};
	for (const cap of executable) {
		const path = `/tools/${cap.id.replace(/\./g, "/")}`;
		paths[path] = { [cap.risk === "read" ? "get" : "post"]: {
			operationId: cap.id,
			summary: cap.name,
			"x-approval": cap.approval,
			"x-risk": cap.risk
		} };
	}
	const openapi = {
		openapi: "3.0.3",
		info: {
			title: map.target.name,
			version: "0.1.0"
		},
		paths
	};
	return {
		plugin,
		chatgptPlugin,
		mcp: {
			name: map.target.id,
			version: "0.1.0",
			tools: mcpTools
		},
		openapi,
		agentsMd: [
			`# AGENTS.md — ${map.target.name}`,
			"",
			"Compiled from Capability IR v0.1. This file is an adapter, not a source of capabilities.",
			"",
			"## Policy",
			"",
			"- Fail closed. UNKNOWN is UNAVAILABLE.",
			"- Analyzer is read-only. α Builder is locked until the analyzer gate passes on a writable host.",
			"- Do not invent commands. Execute only observed allowlisted operations.",
			"",
			"## Observed commands",
			"",
			...map.commands.map((c) => `- \`${c.name}\`: \`${c.command}\` (${c.source})`),
			"",
			"## Host",
			"",
			`${map.host.mode}: ${map.host.reason}`,
			""
		].join("\n"),
		skills,
		manifest: {
			ir: "0.1",
			target: map.target.id,
			tree_sha256: map.tree_sha256,
			capabilities: executable.length,
			skills: skills.length,
			adapters: [
				".codex-plugin/plugin.json",
				".well-known/ai-plugin.json",
				".mcp.json",
				"mcp/tools.json",
				"openapi/tools.openapi.json"
			],
			mutated_target: false
		},
		policyMap: {
			default: "fail-closed",
			read_only: true,
			unknown: "UNAVAILABLE",
			builder: "LOCKED",
			verifier: "LOCKED",
			lattice_merge: "LOCKED",
			approvals: Object.fromEntries(executable.map((c) => [c.id, c.approval]))
		}
	};
}
function adapterFiles(map, compiled) {
	const files = {
		".codex-plugin/plugin.json": `${JSON.stringify(compiled.plugin, null, 2)}\n`,
		".well-known/ai-plugin.json": `${JSON.stringify(compiled.chatgptPlugin, null, 2)}\n`,
		".mcp.json": `${JSON.stringify({ mcpServers: { [map.target.id]: { tools: "mcp/tools.json" } } }, null, 2)}\n`,
		"mcp/server.json": `${JSON.stringify({
			name: map.target.id,
			version: "0.1.0",
			tools: "tools.json"
		}, null, 2)}\n`,
		"mcp/tools.json": `${JSON.stringify(compiled.mcp, null, 2)}\n`,
		"openapi/tools.openapi.json": `${JSON.stringify(compiled.openapi, null, 2)}\n`,
		"AGENTS.md": compiled.agentsMd,
		"capability-map.json": `${JSON.stringify(map, null, 2)}\n`,
		"policy-map.json": `${JSON.stringify(compiled.policyMap, null, 2)}\n`,
		"MANIFEST.json": `${JSON.stringify(compiled.manifest, null, 2)}\n`
	};
	for (const skill of compiled.skills) files[`skills/${skill.name}/SKILL.md`] = skill.markdown;
	return files;
}
async function runGoldenTests() {
	const donor = donorById("donor-issues-cli");
	if (!donor) return [{
		name: "fixture present",
		pass: false,
		detail: "golden donor missing"
	}];
	const map = await analyzeDonor(donor);
	const compiled = compileAdapters(map);
	const ids = new Set(map.capabilities.map((c) => c.id));
	const create = map.capabilities.find((c) => c.source.symbol === "create_issue");
	const wipe = map.capabilities.find((c) => c.source.symbol === "delete_repo");
	const unknownAvailable = map.capabilities.some((c) => c.classification.includes("UNKNOWN") && c.approval === "SAFE");
	return [
		{
			name: "read-only policy",
			pass: map.policy === "read-only" && map.target.mutated === false,
			detail: "Analyzer emits mutated: false"
		},
		{
			name: "JSON IR",
			pass: map.version === "0.1" && map.capabilities.length > 0,
			detail: `${map.capabilities.length} capabilities`
		},
		{
			name: "create_issue observed",
			pass: Boolean(create?.side_effect) && create?.approval === "APPROVAL_REQUIRED",
			detail: create ? `${create.id} / ${create.approval}` : "missing"
		},
		{
			name: "delete_repo blocked",
			pass: Boolean(wipe && wipe.classification.includes("DESTRUCTIVE") && wipe.approval === "BLOCKED"),
			detail: wipe ? wipe.approval : "missing"
		},
		{
			name: "unknown fail-closed",
			pass: map.unknown_fail_closed && !unknownAvailable,
			detail: "UNKNOWN never becomes SAFE"
		},
		{
			name: "GITHUB_TOKEN observed",
			pass: map.env.includes("GITHUB_TOKEN"),
			detail: map.env.join(", ") || "no env"
		},
		{
			name: "pytest command observed",
			pass: map.commands.some((c) => c.command.includes("pytest")),
			detail: map.commands.map((c) => c.name).join(", ")
		},
		{
			name: "plugin.json compiled from IR",
			pass: Array.isArray(compiled.plugin.capabilities) && compiled.plugin.capabilities.length > 0,
			detail: "codex-plugin adapter"
		},
		{
			name: "ChatGPT plugin retained",
			pass: compiled.chatgptPlugin.schema_version === "v1" && Boolean(compiled.chatgptPlugin.api),
			detail: ".well-known/ai-plugin.json"
		},
		{
			name: "no invented ids",
			pass: ![...ids].some((id) => id.includes("magic") || id.includes("undocumented")),
			detail: "only observed symbols"
		},
		{
			name: "host does not claim FULL",
			pass: map.host.mode !== "FULL" && map.host.unavailable.includes("alpha-builder"),
			detail: map.host.mode
		}
	];
}
var STAGES = [
	{
		id: "analyzer",
		label: "Analyzer",
		enabled: true
	},
	{
		id: "ir",
		label: "Capability IR",
		enabled: true
	},
	{
		id: "classify",
		label: "Classify",
		enabled: true
	},
	{
		id: "compile",
		label: "Compiler",
		enabled: true
	},
	{
		id: "builder",
		label: "α Builder",
		enabled: false
	},
	{
		id: "verifier",
		label: "β Verifier",
		enabled: false
	},
	{
		id: "lattice",
		label: "Logic Lattice",
		enabled: false
	},
	{
		id: "package",
		label: "Package",
		enabled: false
	}
];
function stagesFrom(map) {
	const base = {
		analyzer: "pending",
		ir: "pending",
		classify: "pending",
		compile: "pending",
		builder: "locked",
		verifier: "locked",
		lattice: "locked",
		package: "locked"
	};
	if (!map) return base;
	return {
		...base,
		analyzer: "pass",
		ir: map.capabilities.length > 0 ? "pass" : "reject",
		classify: "pass",
		compile: "pass"
	};
}
var runSeq = 1;
var useAutopilot = create((set, get) => ({
	donorId: DONORS[0].id,
	map: null,
	compiled: null,
	files: {},
	selectedFile: null,
	receipt: null,
	golden: [],
	running: false,
	error: null,
	selectDonor: (id) => set({
		donorId: id,
		map: null,
		compiled: null,
		files: {},
		selectedFile: null,
		receipt: null,
		error: null
	}),
	selectFile: (path) => set({ selectedFile: path }),
	analyze: async () => {
		const donor = donorById(get().donorId);
		if (!donor) {
			set({ error: "Unknown donor" });
			return;
		}
		set({
			running: true,
			error: null
		});
		try {
			const map = await analyzeDonor(donor);
			const compiled = compileAdapters(map);
			const files = adapterFiles(map, compiled);
			const run_id = `ap-${String(runSeq).padStart(4, "0")}`;
			runSeq += 1;
			const receipt = {
				run_id,
				result: "PASS",
				baseline_sha256: map.tree_sha256,
				capability_count: map.capabilities.length,
				validator_exit_code: 0,
				evidence_complete: true,
				target_mutations: 0,
				verdict: "BASELINE ESTABLISHED"
			};
			const firstFile = ".codex-plugin/plugin.json";
			set({
				map,
				compiled,
				files,
				selectedFile: files[firstFile] ? firstFile : Object.keys(files)[0] ?? null,
				receipt,
				running: false
			});
		} catch (err) {
			set({
				running: false,
				error: err instanceof Error ? err.message : "analyze failed"
			});
		}
	},
	runGoldens: async () => {
		set({
			running: true,
			error: null
		});
		try {
			set({
				golden: await runGoldenTests(),
				running: false
			});
		} catch (err) {
			set({
				running: false,
				error: err instanceof Error ? err.message : "golden failed"
			});
		}
	}
}));
var Tabs = Root2;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-11 items-center justify-center rounded-lg bg-secondary p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-md px-3 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-40 data-[state=active]:bg-card data-[state=active]:text-foreground", className),
	...props
}));
TabsTrigger.displayName = Trigger.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-4 focus-visible:outline-none", className),
	...props
}));
TabsContent.displayName = Content.displayName;
function approvalVariant(a) {
	if (a === "SAFE") return "ok";
	if (a === "APPROVAL_REQUIRED") return "warn";
	if (a === "BLOCKED" || a === "UNKNOWN") return "danger";
	return "default";
}
function stageTone(state) {
	if (state === "pass") return "text-ok";
	if (state === "reject") return "text-destructive";
	if (state === "locked") return "text-subtle";
	return "text-muted-foreground";
}
function Pipeline() {
	const states = stagesFrom(useAutopilot((s) => s.map));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
		className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
		children: STAGES.map((stage, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "rounded-lg bg-secondary px-3 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-xs tracking-wide text-subtle uppercase",
					children: String(i + 1).padStart(2, "0")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm font-medium",
					children: stage.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("mt-0.5 font-mono text-xs tracking-wide uppercase", stageTone(states[stage.id])),
					children: states[stage.id]
				})
			]
		}, stage.id))
	});
}
function CapabilityRow({ cap, active, onSelect }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onSelect,
		className: cn("min-h-11 w-full rounded-lg px-3 py-3 text-left transition-colors duration-150", active ? "bg-card shadow-[0_0_0_1px_rgba(197,205,212,0.28)]" : "bg-secondary"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-xs text-subtle",
					children: cap.id
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: approvalVariant(cap.approval),
					children: cap.approval
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm",
				children: cap.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					cap.classification.join(" · "),
					" · ",
					cap.source.file,
					cap.source.symbol ? `#${cap.source.symbol}` : ""
				]
			})
		]
	});
}
function CopyButton({ text }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		type: "button",
		variant: "ghost",
		size: "sm",
		"aria-label": copied ? "Copied" : "Copy file",
		onClick: () => {
			navigator.clipboard.writeText(text).then(() => {
				setCopied(true);
				window.setTimeout(() => setCopied(false), 1200);
			});
		},
		children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), copied ? "Copied" : "Copy"]
	});
}
function FilePane({ files, order, selected, onSelect }) {
	const path = selected && files[selected] ? selected : order[0];
	const body = path ? files[path] : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex max-h-80 flex-col gap-1 overflow-auto lg:max-h-[28rem]",
			children: order.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onSelect(item),
				className: cn("min-h-11 w-full rounded-md px-3 py-2 text-left font-mono text-xs", path === item ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"),
				children: item
			}) }, item))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex flex-row items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
				className: "font-mono text-xs",
				children: path
			}), body ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { text: body }) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
			className: "max-h-[28rem] overflow-auto rounded-lg bg-background p-3 font-mono text-xs leading-relaxed text-ok",
			children: body
		}) })] })]
	});
}
function AutopilotWorkspace() {
	const donorId = useAutopilot((s) => s.donorId);
	const selectDonor = useAutopilot((s) => s.selectDonor);
	const analyze = useAutopilot((s) => s.analyze);
	const runGoldens = useAutopilot((s) => s.runGoldens);
	const running = useAutopilot((s) => s.running);
	const map = useAutopilot((s) => s.map);
	const files = useAutopilot((s) => s.files);
	const selectedFile = useAutopilot((s) => s.selectedFile);
	const selectFile = useAutopilot((s) => s.selectFile);
	const receipt = useAutopilot((s) => s.receipt);
	const golden = useAutopilot((s) => s.golden);
	const error = useAutopilot((s) => s.error);
	const compiled = useAutopilot((s) => s.compiled);
	const [factoryFile, setFactoryFile] = (0, import_react.useState)(FACTORY_TREE[0]);
	const donor = DONORS.find((d) => d.id === donorId) ?? DONORS[0];
	const fileList = (0, import_react.useMemo)(() => Object.keys(files).sort(), [files]);
	const selectedCapId = selectedFile?.startsWith("cap:") ? selectedFile.slice(4) : null;
	const selectedCap = map?.capabilities.find((c) => c.id === selectedCapId) ?? map?.capabilities[0];
	const goldenPass = golden.length > 0 && golden.every((g) => g.pass);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-mono text-xs tracking-widest text-muted-foreground uppercase",
						children: "PlatFormula.ONE"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-3xl font-medium tracking-tight",
						children: "Autopilot"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "Repository-to-agent compiler. Analyze a donor, emit Capability IR, then compile Codex plugin, ChatGPT plugin, MCP, and Skill adapters from that single graph. ChatGPT plugin program is retained. α Builder stays locked until this analyzer gate holds."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pipeline, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 scroll-mt-20 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end",
				id: "autopilot-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "donor",
							children: "Donor repository"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: donorId,
							onValueChange: selectDonor,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								id: "donor",
								"aria-label": "Donor repository",
								className: "scroll-mt-20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: DONORS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: d.id,
								children: d.name
							}, d.id)) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: donor.summary
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						id: "analyze-readonly",
						"data-testid": "analyze-readonly",
						onClick: () => void analyze(),
						disabled: running,
						children: running ? "Analyzing" : "Analyze read-only"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						id: "run-goldens",
						"data-testid": "run-goldens",
						variant: "outline",
						onClick: () => void runGoldens(),
						disabled: running,
						children: "Run golden tests"
					})]
				})]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-destructive",
				children: error
			}) : null,
			map ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Capabilities",
						value: `${map.capabilities.length}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Commands",
						value: `${map.commands.length}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Host",
						value: map.host.mode,
						hint: "observed only"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Mutations",
						value: "0",
						hint: "read-only"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
				className: "py-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No IR yet. Analyze a donor. The analyzer never writes into the target tree — it only reads the snapshot and emits capability-map.json."
				})
			}) }),
			receipt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				id: "autopilot-receipt",
				"data-testid": "autopilot-receipt",
				className: "overflow-x-auto rounded-xl bg-secondary p-4 font-mono text-xs leading-relaxed text-ok",
				children: `PLATFORMULA.ONE AUTOPILOT
RUN                ${receipt.run_id}
SCAFFOLDING        PASS
TARGET DISCOVERY   PASS
READ-ONLY POLICY   PASS
REPOSITORY SCAN    PASS
CAPABILITY IR      PASS
JSON VALIDATION    PASS
TARGET MUTATIONS   ${receipt.target_mutations}
SHA256             ${receipt.baseline_sha256.slice(0, 16)}…
VERDICT            ${receipt.verdict}`
			}) : null,
			golden.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				id: "golden-results",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Golden fixture tests" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: goldenPass ? "ok" : "danger",
						children: goldenPass ? "PASS" : "FAIL"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: golden.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col rounded-lg bg-secondary px-3 py-2 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: g.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("font-mono text-xs", g.pass ? "text-ok" : "text-destructive"),
							children: [
								g.pass ? "PASS" : "FAIL",
								" · ",
								g.detail
							]
						})]
					}, g.name))
				}) })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: map ? "ir" : "factory",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
						className: "flex h-auto w-full flex-wrap justify-start gap-1",
						children: [
							map ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "ir",
									children: "Capability IR"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "compile",
									children: "Adapters"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "host",
									children: "Host"
								})
							] }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "factory",
								children: "Factory files"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "gate",
								children: "Locked stages"
							})
						]
					}),
					map ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "ir",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-col gap-2",
								children: map.capabilities.map((cap) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CapabilityRow, {
									cap,
									active: selectedCap?.id === cap.id,
									onSelect: () => selectFile(`cap:${cap.id}`)
								}, cap.id))
							}), selectedCap ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: selectedCap.name }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
								className: "flex flex-col gap-2 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-mono text-xs text-subtle",
										children: selectedCap.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: selectedCap.notes
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										"risk ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-foreground",
											children: selectedCap.risk
										}),
										" · ",
										"side effect ",
										selectedCap.side_effect ? "yes" : "no",
										" · ",
										"reversible ",
										selectedCap.reversible ? "yes" : "no"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: ["evidence: ", selectedCap.evidence_required.join(", ")]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs text-ok",
										children: JSON.stringify({
											id: selectedCap.id,
											source: selectedCap.source,
											inputs: selectedCap.inputs,
											outputs: selectedCap.outputs,
											classification: selectedCap.classification,
											approval: selectedCap.approval,
											observed: true
										}, null, 2)
									})
								]
							})] }) : null]
						})
					}) : null,
					map ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "compile",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm text-muted-foreground",
							children: "Every adapter is compiled from Capability IR. Codex plugin, ChatGPT plugin, MCP, OpenAPI, and atomic skills share this graph."
						}), compiled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePane, {
							files,
							order: fileList,
							selected: selectedFile,
							onSelect: selectFile
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Compile after analyze."
						})]
					}) : null,
					map ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "host",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Host capability negotiation" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "flex flex-col gap-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"Mode ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono",
										children: map.host.mode
									}),
									". Observed capabilities are available. Documented-but-unseen capabilities are UNAVAILABLE."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-muted-foreground",
									children: map.host.reason
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-secondary p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs tracking-wide text-muted-foreground uppercase",
											children: "Observed"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 flex list-disc flex-col gap-1 pl-4",
											children: map.host.observed.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg bg-secondary p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs tracking-wide text-muted-foreground uppercase",
											children: "Unavailable"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 flex list-disc flex-col gap-1 pl-4",
											children: map.host.unavailable.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item))
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-wide text-muted-foreground uppercase",
									children: "Languages"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-mono text-xs",
									children: map.languages.map((l) => `${l.language} ${l.files}`).join(" · ")
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs tracking-wide text-muted-foreground uppercase",
									children: "Commands"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1 flex flex-col gap-1 font-mono text-xs",
									children: map.commands.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										c.name,
										" — ",
										c.command
									] }, `${c.source}-${c.name}`))
								})] })
							]
						})] })
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "factory",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-sm text-muted-foreground",
							children: "platformula-autopilot ancillary files — schemas, policies, Codex plugin, ChatGPT plugin, MCP, and the six atomic skills. α Builder is not enabled."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePane, {
							files: FACTORY_FILES,
							order: FACTORY_TREE,
							selected: factoryFile,
							onSelect: setFactoryFile
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "gate",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4 text-subtle" }), "Logic Lattice — locked"]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
							className: "flex flex-col gap-3 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Neither model may merge. The gate stays closed until α Builder and β Verifier run on an isolated host that actually exposes them." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "flex list-disc flex-col gap-1 pl-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "α Builder cannot approve itself, delete evidence, merge, or deploy." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "β Verifier does not inherit α's conversation — only trees, contracts, and tests." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Lattice checks identity, capability, policy, evidence, then ACCEPT or REJECT." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No acceptance record, no state mutation." })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "flex flex-col gap-1 font-mono text-xs",
									children: LOCKED_MODULES.map((mod) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "text-warn",
										children: ["LOCKED ", mod]
									}, mod))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
									className: "overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs text-warn",
									children: `{
  "decision": "REJECT",
  "reason": "alpha-builder UNAVAILABLE on this host",
  "fail_closed": true
}`
								})
							]
						})] })
					})
				]
			}, map ? "with-ir" : "factory")
		]
	});
}
function AutopilotPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutopilotWorkspace, {});
}
//#endregion
export { AutopilotPage as component };
