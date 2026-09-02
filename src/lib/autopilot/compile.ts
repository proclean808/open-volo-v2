import type { Capability, CapabilityMap, CompiledAdapters } from "@/lib/autopilot/types";

function domainOf(id: string): string {
  const parts = id.split(".");
  return parts.length > 1 ? parts.slice(0, -1).join(".") : "repository";
}

function skillMarkdown(name: string, caps: Capability[]): string {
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
    "",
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

export function compileAdapters(map: CapabilityMap): CompiledAdapters {
  const executable = map.capabilities.filter((c) => c.approval !== "UNKNOWN");
  const byDomain = new Map<string, Capability[]>();
  for (const cap of executable) {
    const domain = domainOf(cap.id);
    const list = byDomain.get(domain) ?? [];
    list.push(cap);
    byDomain.set(domain, list);
  }

  const skills = [...byDomain.entries()].map(([name, caps]) => ({
    name,
    markdown: skillMarkdown(name, caps),
  }));

  const mcpTools = executable.map((cap) => ({
    name: cap.id.replace(/[^\w.]/g, "_"),
    description: cap.name,
    approval: cap.approval,
    inputSchema: {
      type: "object",
      properties: Object.fromEntries(
        Object.entries(cap.inputs).map(([k, v]) => [k, { type: v }]),
      ),
      required: Object.keys(cap.inputs),
    },
  }));

  const plugin = {
    name: `platformula.${map.target.id}`,
    version: "0.1.0",
    format: "codex-plugin",
    schema: "codex-plugin/v1",
    policy: "fail-closed",
    host_modes: ["ADVISORY", "BOUNDED", "FULL"],
    capabilities: executable.map((c) => c.id),
    skills: skills.map((s) => ({ name: s.name, path: `skills/${s.name}/SKILL.md` })),
    mcp: { tools: mcpTools.map((t) => t.name) },
    unknown: "UNAVAILABLE",
  };

  const chatgptPlugin = {
    schema_version: "v1",
    name_for_human: map.target.name,
    name_for_model: map.target.id.replace(/[^a-z0-9_]/gi, "_"),
    description_for_human: `Observed tools compiled from ${map.target.name}. Unknown capabilities are unavailable.`,
    description_for_model:
      "Call only tools listed in the OpenAPI document. Do not invent endpoints. Fail closed on UNKNOWN.",
    auth: { type: "none" },
    api: { type: "openapi", url: "openapi/tools.openapi.json" },
    contact_email: "lab@openvolo.local",
    legal_info_url: "https://openvolo.local/legal",
  };

  const paths: Record<string, unknown> = {};
  for (const cap of executable) {
    const path = `/tools/${cap.id.replace(/\./g, "/")}`;
    const method = cap.risk === "read" ? "get" : "post";
    paths[path] = {
      [method]: {
        operationId: cap.id,
        summary: cap.name,
        "x-approval": cap.approval,
        "x-risk": cap.risk,
      },
    };
  }

  const openapi = {
    openapi: "3.0.3",
    info: { title: map.target.name, version: "0.1.0" },
    paths,
  };

  const mcp = {
    name: map.target.id,
    version: "0.1.0",
    tools: mcpTools,
  };

  const agentsMd = [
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
    "",
  ].join("\n");

  const manifest = {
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
      "openapi/tools.openapi.json",
    ],
    mutated_target: false,
  };

  const policyMap = {
    default: "fail-closed",
    read_only: true,
    unknown: "UNAVAILABLE",
    builder: "LOCKED",
    verifier: "LOCKED",
    lattice_merge: "LOCKED",
    approvals: Object.fromEntries(executable.map((c) => [c.id, c.approval])),
  };

  return {
    plugin,
    chatgptPlugin,
    mcp,
    openapi,
    agentsMd,
    skills,
    manifest,
    policyMap,
  };
}

export function adapterFiles(map: CapabilityMap, compiled: CompiledAdapters): Record<string, string> {
  const files: Record<string, string> = {
    ".codex-plugin/plugin.json": `${JSON.stringify(compiled.plugin, null, 2)}\n`,
    ".well-known/ai-plugin.json": `${JSON.stringify(compiled.chatgptPlugin, null, 2)}\n`,
    ".mcp.json": `${JSON.stringify({ mcpServers: { [map.target.id]: { tools: "mcp/tools.json" } } }, null, 2)}\n`,
    "mcp/server.json": `${JSON.stringify({ name: map.target.id, version: "0.1.0", tools: "tools.json" }, null, 2)}\n`,
    "mcp/tools.json": `${JSON.stringify(compiled.mcp, null, 2)}\n`,
    "openapi/tools.openapi.json": `${JSON.stringify(compiled.openapi, null, 2)}\n`,
    "AGENTS.md": compiled.agentsMd,
    "capability-map.json": `${JSON.stringify(map, null, 2)}\n`,
    "policy-map.json": `${JSON.stringify(compiled.policyMap, null, 2)}\n`,
    "MANIFEST.json": `${JSON.stringify(compiled.manifest, null, 2)}\n`,
  };
  for (const skill of compiled.skills) {
    files[`skills/${skill.name}/SKILL.md`] = skill.markdown;
  }
  return files;
}
