import type {
  ActionClass,
  Approval,
  Capability,
  CapabilityMap,
  DiscoveredCommand,
  DonorRepo,
  HostNegotiation,
  LanguageCount,
  Risk,
  SourceRef,
} from "@/lib/autopilot/types";

const PY_DEF = /(?:^|\n)def\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/g;
const TS_FN =
  /(?:^|\n)export\s+(?:async\s+)?function\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/g;
const ROUTE_FILE = /createFileRoute\(\s*["']([^"']+)["']\s*\)/g;
const ROUTE_HTTP =
  /\.(get|post|put|patch|delete)\(\s*["']([^"']+)["']/gi;
const ENV_OS = /os\.environ(?:\[["']([A-Z][A-Z0-9_]+)["']\]|\.get\(["']([A-Z][A-Z0-9_]+)["']\))/g;
const ENV_PROC = /process\.env\.([A-Z][A-Z0-9_]+)/g;
const OPENAPI_OP = /operationId:\s*["']?([A-Za-z_][\w]*)/g;

function inferLanguage(path: string): string | null {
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

function parseArgs(raw: string): Record<string, string> {
  const inputs: Record<string, string> = {};
  const parts = raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  for (const part of parts) {
    const cleaned = part.replace(/\s*=\s*.*$/, "").replace(/:.*$/, "").trim();
    const name = cleaned.replace(/^\*/, "").replace(/^.*\s/, "");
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

function lineOf(source: string, index: number): number {
  return source.slice(0, index).split("\n").length;
}

function classifySymbol(name: string, bodyHint: string): ActionClass[] {
  const hay = `${name} ${bodyHint}`.toLowerCase();
  const classes = new Set<ActionClass>();
  if (/wipe|delete|drop|rmtree|destroy|remove|unlink/.test(hay)) classes.add("DESTRUCTIVE");
  if (/sudo|magisk|zygisk|root|privileged|admin/.test(hay)) classes.add("PRIVILEGED");
  if (/shizuku|adb|telephony|accessibility|zygisk|magisk|termux|phoneclaw/.test(hay)) classes.add("DEVICE");
  if (/token|oauth|password|auth|bearer|login/.test(hay)) classes.add("AUTH");
  if (/payment|stripe|invoice|ledger|price/.test(hay)) classes.add("FINANCIAL");
  if (/fetch|requests\.|httpx|axios|https?:\/\//.test(hay)) classes.add("NETWORK");
  if (/subprocess|os\.system|execsync|spawn|child_process/.test(hay)) classes.add("EXECUTE");
  if (/create|update|put|post|patch|write|bind|grant|set|dispatch|mount/.test(hay)) {
    classes.add("WRITE");
  }
  if (/list|get|read|query|dump|status|health|route/.test(hay)) classes.add("READ");
  if (classes.size === 0) classes.add("UNKNOWN");
  return [...classes];
}

function riskFrom(classes: ActionClass[]): Risk {
  if (classes.includes("DESTRUCTIVE")) return "destructive";
  if (classes.includes("EXECUTE") || classes.includes("PRIVILEGED")) return "execute";
  if (classes.includes("NETWORK")) return "network";
  if (classes.includes("WRITE") || classes.includes("DEVICE")) return "write";
  if (classes.includes("READ")) return "read";
  return "unknown";
}

function approvalFrom(classes: ActionClass[], risk: Risk): Approval {
  if (classes.includes("UNKNOWN") && classes.length === 1) return "UNKNOWN";
  if (classes.includes("DESTRUCTIVE") || classes.includes("PRIVILEGED") || classes.includes("FINANCIAL")) {
    return "BLOCKED";
  }
  if (risk === "write" || risk === "execute" || risk === "network" || classes.includes("AUTH") || classes.includes("DEVICE")) {
    return "APPROVAL_REQUIRED";
  }
  if (risk === "read") return "SAFE";
  return "UNKNOWN";
}

function idFrom(file: string, symbol: string): string {
  const stem = file
    .replace(/\.[^.]+$/, "")
    .split("/")
    .filter((p) => p !== "src" && p !== "lib")
    .join(".");
  const slug = symbol.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();
  return `${stem}.${slug}`.replace(/^\./, "");
}

function titleize(symbol: string): string {
  const spaced = symbol.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function symbolSpan(source: string, index: number, isPy: boolean): string {
  const re = isPy
    ? /\n(?:async\s+)?def\s+/
    : /\n(?:export\s+)?(?:async\s+)?function\s+/;
  const rel = source.slice(index + 1).search(re);
  const end = rel === -1 ? Math.min(source.length, index + 1200) : index + 1 + rel;
  return source.slice(index, end);
}

function makeCapability(
  file: string,
  symbol: string,
  args: string,
  hint: string,
  index: number,
  source: string,
): Capability {
  const classification = classifySymbol(symbol, hint);
  const risk = riskFrom(classification);
  const approval = approvalFrom(classification, risk);
  const side = risk !== "read";
  const src: SourceRef = { file, symbol, line: lineOf(source, index) };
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
    notes:
      approval === "UNKNOWN"
        ? "Fail-closed: unknown capability is not available."
        : approval === "BLOCKED"
          ? "Blocked until a human policy override exists. Analyzer does not enable it."
          : "Observed in source. Available only if the active host also exposes the same capability.",
  };
}

function extractFunctions(path: string, source: string): Capability[] {
  const out: Capability[] = [];
  const run = (re: RegExp) => {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(source))) {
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

function extractRoutes(path: string, source: string, routes: CapabilityMap["routes"]) {
  let m: RegExpExecArray | null;
  ROUTE_FILE.lastIndex = 0;
  while ((m = ROUTE_FILE.exec(source))) {
    routes.push({ method: "GET", path: m[1], file: path });
  }
  ROUTE_HTTP.lastIndex = 0;
  while ((m = ROUTE_HTTP.exec(source))) {
    routes.push({ method: m[1].toUpperCase(), path: m[2], file: path });
  }
}

function extractEnv(source: string, env: Set<string>) {
  let m: RegExpExecArray | null;
  ENV_OS.lastIndex = 0;
  while ((m = ENV_OS.exec(source))) env.add(m[1] || m[2]);
  ENV_PROC.lastIndex = 0;
  while ((m = ENV_PROC.exec(source))) env.add(m[1]);
  if (source.includes("GITHUB_TOKEN")) env.add("GITHUB_TOKEN");
  if (source.includes("VITE_AUTH_ENABLED")) env.add("VITE_AUTH_ENABLED");
}

function extractCommands(files: DonorRepo["files"]): DiscoveredCommand[] {
  const commands: DiscoveredCommand[] = [];
  const pkg = files["package.json"];
  if (pkg) {
    try {
      const json = JSON.parse(pkg) as { scripts?: Record<string, string> };
      for (const [name, command] of Object.entries(json.scripts ?? {})) {
        const kind: DiscoveredCommand["kind"] = name.includes("test")
          ? "test"
          : name === "build" || name === "dev" || name === "start"
            ? "script"
            : "script";
        commands.push({ name, command, source: "package.json", kind });
      }
    } catch {
      /* ignore invalid json */
    }
  }
  const pyproject = files["pyproject.toml"];
  if (pyproject) {
    const script = pyproject.match(/\[project\.scripts\]\s+([a-z0-9-]+)\s*=\s*"([^"]+)"/i);
    if (script) {
      commands.push({
        name: script[1],
        command: `python -m ${script[2]}`,
        source: "pyproject.toml",
        kind: "cli",
      });
    }
    if (pyproject.includes("pytest")) {
      commands.push({ name: "pytest", command: "pytest", source: "pyproject.toml", kind: "test" });
    }
  }
  const docker = files["Dockerfile"];
  if (docker) {
    const cmd = docker.match(/CMD\s+\[([^\]]+)\]/);
    if (cmd) {
      commands.push({
        name: "docker-cmd",
        command: cmd[1].replace(/"/g, "").replace(/,/g, " "),
        source: "Dockerfile",
        kind: "docker",
      });
    }
  }
  const workflow = Object.entries(files).find(([p]) => p.includes(".github/workflows/"));
  if (workflow) {
    const run = workflow[1].match(/run:\s*(.+)/);
    if (run) {
      commands.push({
        name: "ci",
        command: run[1].trim(),
        source: workflow[0],
        kind: "test",
      });
    }
  }
  return commands;
}

function extractDependencies(files: DonorRepo["files"]): CapabilityMap["dependencies"] {
  const deps: CapabilityMap["dependencies"] = [];
  const pkg = files["package.json"];
  if (pkg) {
    try {
      const json = JSON.parse(pkg) as { dependencies?: Record<string, string> };
      for (const name of Object.keys(json.dependencies ?? {})) {
        deps.push({ ecosystem: "npm", name });
      }
    } catch {
      /* ignore */
    }
  }
  const pyproject = files["pyproject.toml"];
  if (pyproject) {
    const block = pyproject.match(/dependencies\s*=\s*\[([\s\S]*?)\]/);
    if (block) {
      for (const item of block[1].matchAll(/"([^">=]+)/g)) {
        deps.push({ ecosystem: "pypi", name: item[1] });
      }
    }
  }
  return deps;
}

function extractOpenApi(files: DonorRepo["files"]): Capability[] {
  const caps: Capability[] = [];
  for (const [path, source] of Object.entries(files)) {
    if (!/openapi\.(ya?ml|json)$/.test(path) && !source.trim().startsWith("openapi:")) continue;
    OPENAPI_OP.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = OPENAPI_OP.exec(source))) {
      caps.push(makeCapability(path, m[1], "", source.slice(m.index, m.index + 200), m.index, source));
    }
    if (path.endsWith(".json")) {
      try {
        const doc = JSON.parse(source) as {
          paths?: Record<string, Record<string, { operationId?: string }>>;
        };
        for (const [route, methods] of Object.entries(doc.paths ?? {})) {
          for (const [method, op] of Object.entries(methods)) {
            const symbol = op.operationId ?? `${method}_${route.replace(/\W+/g, "_")}`;
            caps.push(makeCapability(path, symbol, "", `${method} ${route}`, 0, `${method} ${route}`));
          }
        }
      } catch {
        /* ignore */
      }
    }
  }
  return caps;
}

function negotiateHost(map: Omit<CapabilityMap, "host">): HostNegotiation {
  const observed: string[] = ["filesystem-read", "capability-ir", "json-emit"];
  const unavailable = [
    "independent-subagents",
    "canonical-tree-write",
    "deploy",
    "merge",
  ];
  const hasTests = map.commands.some((c) => c.kind === "test");
  const hasBuild = map.commands.some((c) => c.name === "build" || c.kind === "docker");
  const hasShell = hasBuild || hasTests;
  if (hasShell) observed.push("observed-commands");
  if (hasTests) observed.push("observed-tests");

  // This preview host can analyze and compile. It cannot run α/β isolation.
  const mode: HostNegotiation["mode"] = "ADVISORY";
  unavailable.push("alpha-builder", "beta-verifier", "lattice-merge");
  return {
    mode,
    observed,
    unavailable,
    reason:
      "Host exposes read-only analysis and IR compilation. α Builder, β Verifier, and Lattice merge are not observed here — they stay UNAVAILABLE.",
  };
}

export async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function analyzeDonor(donor: DonorRepo): Promise<CapabilityMap> {
  const languages = new Map<string, LanguageCount>();
  const capabilities: Capability[] = [];
  const routes: CapabilityMap["routes"] = [];
  const env = new Set<string>();
  let bytes = 0;

  const sorted = Object.keys(donor.files).sort();
  for (const path of sorted) {
    const source = donor.files[path];
    bytes += source.length;
    const lang = inferLanguage(path) ?? "other";
    const prev = languages.get(lang) ?? { language: lang, files: 0, bytes: 0 };
    prev.files += 1;
    prev.bytes += source.length;
    languages.set(lang, prev);
    capabilities.push(...extractFunctions(path, source));
    extractRoutes(path, source, routes);
    extractEnv(source, env);
  }
  capabilities.push(...extractOpenApi(donor.files));

  const unique = new Map<string, Capability>();
  for (const cap of capabilities) {
    if (!unique.has(cap.id)) unique.set(cap.id, cap);
  }

  const tree = sorted.map((p) => `${p}\n${donor.files[p]}`).join("\n--\n");
  const tree_sha256 = await sha256(tree);

  const draft: Omit<CapabilityMap, "host"> = {
    version: "0.1",
    generated_by: "platformula-autopilot",
    policy: "read-only",
    target: {
      id: donor.id,
      name: donor.name,
      files: sorted.length,
      bytes,
      mutated: false,
    },
    languages: [...languages.values()].sort((a, b) => b.files - a.files),
    capabilities: [...unique.values()].sort((a, b) => a.id.localeCompare(b.id)),
    commands: extractCommands(donor.files),
    env: [...env].sort(),
    routes,
    dependencies: extractDependencies(donor.files),
    tree_sha256,
    unknown_fail_closed: true,
  };

  return { ...draft, host: negotiateHost(draft) };
}

export function capabilityJson(map: CapabilityMap): string {
  return `${JSON.stringify(map, null, 2)}\n`;
}
