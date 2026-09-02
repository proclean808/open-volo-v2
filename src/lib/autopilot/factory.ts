/** Factory contracts for platformula-autopilot. These are the compiler's own files, not donor IR. */

function skill(name: string, title: string, can: string[], cannot: string[]): string {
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
    "",
  ].join("\n");
}

export const FACTORY_FILES: Record<string, string> = {
  ".codex-plugin/plugin.json": `${JSON.stringify(
    {
      name: "platformula-autopilot",
      version: "0.1.0",
      format: "codex-plugin",
      schema: "codex-plugin/v1",
      policy: "fail-closed",
      host_modes: ["FULL", "BOUNDED", "ADVISORY", "UNSUPPORTED"],
      unknown: "UNAVAILABLE",
      skills: [
        "repo-analyzer",
        "capability-compiler",
        "bounded-builder",
        "independent-verifier",
        "donor-assimilator",
        "release-preflight",
      ],
      stages: {
        analyzer: "enabled",
        compiler: "enabled",
        builder: "LOCKED",
        verifier: "LOCKED",
        lattice: "LOCKED",
        package: "enabled-after-accept",
      },
    },
    null,
    2,
  )}\n`,
  ".well-known/ai-plugin.json": `${JSON.stringify(
    {
      schema_version: "v1",
      name_for_human: "PlatFormula.ONE Autopilot",
      name_for_model: "platformula_autopilot",
      description_for_human:
        "Repository-to-agent compiler. Analyzes a repo, emits Capability IR, compiles Codex, ChatGPT, MCP, and Skill adapters.",
      description_for_model:
        "Call only tools listed in the OpenAPI document. Do not invent endpoints. Fail closed on UNKNOWN. Analyzer is read-only. α Builder is locked.",
      auth: { type: "none" },
      api: { type: "openapi", url: "openapi/tools.openapi.json" },
      contact_email: "lab@openvolo.local",
      legal_info_url: "https://openvolo.local/legal",
    },
    null,
    2,
  )}\n`,
  ".mcp.json": `${JSON.stringify(
    {
      mcpServers: {
        "platformula-autopilot": {
          command: "python",
          args: ["-m", "autopilot", "status"],
        },
      },
    },
    null,
    2,
  )}\n`,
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
  "skills/repo-analyzer/SKILL.md": skill(
    "repo-analyzer",
    "Repository Analyzer",
    [
      "Read files, AST, routes, schemas, workflows, dependencies.",
      "Emit Capability IR v0.1 as JSON.",
      "Record tree SHA-256 and mutation count (must be 0).",
    ],
    [
      "Patch, write, or delete target files.",
      "Invent capabilities that were not observed.",
      "Enable α Builder.",
    ],
  ),
  "skills/capability-compiler/SKILL.md": skill(
    "capability-compiler",
    "Capability Compiler",
    [
      "Compile IR into Codex plugin, ChatGPT ai-plugin.json, MCP tools, OpenAPI, AGENTS.md, and atomic skills.",
      "Preserve approval and classification from IR.",
    ],
    [
      "Compile undocumented operations.",
      "Weaken BLOCKED to SAFE.",
      "Claim host mode FULL without observation.",
    ],
  ),
  "skills/bounded-builder/SKILL.md": skill(
    "bounded-builder",
    "α Builder",
    [
      "Read, search, grep, analyze.",
      "Create and patch candidate files in /workspaces/run-<uuid>/alpha/.",
      "Run allowlisted build commands.",
    ],
    [
      "Approve itself.",
      "Declare verification success.",
      "Modify acceptance policy, delete evidence, merge, publish, or deploy.",
    ],
  ),
  "skills/independent-verifier/SKILL.md": skill(
    "independent-verifier",
    "β Verifier",
    [
      "Receive original tree hash, candidate tree, objective, contracts, and test policy.",
      "Run static, schema, compile, unit, integration, smoke, and behavioral checks.",
    ],
    [
      "Inherit α conversational state.",
      "Merge or publish.",
      "Skip failed tests.",
    ],
  ),
  "skills/donor-assimilator/SKILL.md": skill(
    "donor-assimilator",
    "Donor Assimilator",
    [
      "Inspect license, extract capabilities, score modules.",
      "Return ASSIMILATE, WRAP, REFERENCE, or REJECT.",
    ],
    [
      "Copy a vendor product wholesale.",
      "Integrate a repository merely because it exists.",
    ],
  ),
  "skills/release-preflight/SKILL.md": skill(
    "release-preflight",
    "Release Preflight",
    [
      "Require Logic Lattice ACCEPT.",
      "Normalize file order, timestamps, JSON, and ZIP metadata.",
      "Emit SHA256SUMS, MANIFEST.json, PROVENANCE.json.",
    ],
    [
      "Substitute hashes for tests.",
      "Package before verification.",
    ],
  ),
};

FACTORY_FILES["schemas/capability.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Capability",
    type: "object",
    required: ["id", "name", "source", "classification", "approval", "observed"],
    properties: {
      id: { type: "string" },
      name: { type: "string" },
      source: {
        type: "object",
        properties: {
          file: { type: "string" },
          symbol: { type: ["string", "null"] },
          line: { type: ["integer", "null"] },
        },
      },
      inputs: { type: "object" },
      outputs: { type: "object" },
      side_effect: { type: "boolean" },
      risk: { enum: ["read", "write", "execute", "network", "destructive", "unknown"] },
      classification: {
        type: "array",
        items: {
          enum: ["READ", "WRITE", "EXECUTE", "NETWORK", "AUTH", "FINANCIAL", "DEVICE", "DESTRUCTIVE", "PRIVILEGED", "UNKNOWN"],
        },
      },
      approval: { enum: ["SAFE", "APPROVAL_REQUIRED", "BLOCKED", "UNKNOWN"] },
      reversible: { type: "boolean" },
      evidence_required: { type: "array", items: { type: "string" } },
      observed: { const: true },
    },
  },
  null,
  2,
)}\n`;

FACTORY_FILES["schemas/evidence.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "EvidenceBundle",
    type: "object",
    required: ["run_id", "capability-map", "receipt"],
    properties: {
      run_id: { type: "string" },
      "capability-map": { type: "object" },
      receipt: { $ref: "receipt.schema.json" },
    },
  },
  null,
  2,
)}\n`;

FACTORY_FILES["schemas/receipt.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "EvidenceReceipt",
    type: "object",
    required: ["run_id", "result", "baseline_sha256", "target_mutations", "verdict"],
    properties: {
      run_id: { type: "string" },
      result: { enum: ["PASS", "REJECT"] },
      baseline_sha256: { type: "string" },
      capability_count: { type: "integer" },
      validator_exit_code: { type: "integer" },
      evidence_complete: { type: "boolean" },
      target_mutations: { const: 0 },
      verdict: { type: "string" },
    },
  },
  null,
  2,
)}\n`;

FACTORY_FILES["schemas/plugin.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "CodexPlugin",
    type: "object",
    required: ["name", "format", "policy", "unknown"],
    properties: {
      name: { type: "string" },
      format: { const: "codex-plugin" },
      policy: { const: "fail-closed" },
      unknown: { const: "UNAVAILABLE" },
      capabilities: { type: "array", items: { type: "string" } },
    },
  },
  null,
  2,
)}\n`;

FACTORY_FILES["schemas/mcp_tools.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "McpTools",
    type: "object",
    required: ["name", "tools"],
    properties: {
      name: { type: "string" },
      tools: { type: "array" },
    },
  },
  null,
  2,
)}\n`;

FACTORY_FILES["schemas/package.schema.json"] = `${JSON.stringify(
  {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "PackageManifest",
    type: "object",
    required: ["ir", "tree_sha256", "mutated_target"],
    properties: {
      ir: { const: "0.1" },
      tree_sha256: { type: "string" },
      mutated_target: { const: false },
    },
  },
  null,
  2,
)}\n`;

export const FACTORY_TREE = Object.keys(FACTORY_FILES).sort();

export const LOCKED_MODULES = [
  "autopilot/builder/executor.py",
  "autopilot/verifier/sandbox.py",
  "autopilot/lattice/authorize.py",
  "autopilot/drivechain/orchestrator.py",
  "autopilot/runtime/builder.py",
  "autopilot/package/deterministic_zip.py",
] as const;
