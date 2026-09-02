export interface PluginIssue {
  path: string;
  message: string;
}

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

/** Validate a plugin folder against the official Codex manifest rules. */
export function validateCodexPlugin(files: Record<string, string>): PluginIssue[] {
  const issues: PluginIssue[] = [];
  const manifestRaw = files[".codex-plugin/plugin.json"];
  if (!manifestRaw) {
    issues.push({ path: ".codex-plugin/plugin.json", message: "Missing. This is the only required Codex entry file." });
    return issues;
  }

  let manifest: unknown;
  try {
    manifest = JSON.parse(manifestRaw);
  } catch {
    issues.push({ path: ".codex-plugin/plugin.json", message: "Not valid JSON." });
    return issues;
  }

  if (!isRecord(manifest)) {
    issues.push({ path: ".codex-plugin/plugin.json", message: "Manifest must be an object." });
    return issues;
  }

  for (const key of ["name", "version", "description"] as const) {
    if (typeof manifest[key] !== "string" || !manifest[key].trim()) {
      issues.push({ path: ".codex-plugin/plugin.json", message: `Required field "${key}" is missing.` });
    }
  }

  if (typeof manifest.name === "string" && manifest.name && !KEBAB.test(manifest.name)) {
    issues.push({ path: ".codex-plugin/plugin.json", message: `"name" must be kebab-case (got ${manifest.name}).` });
  }

  if (typeof manifest.skills === "string") {
    if (!manifest.skills.startsWith("./")) {
      issues.push({ path: ".codex-plugin/plugin.json", message: `"skills" path must start with ./` });
    }
  } else if (manifest.skills !== undefined) {
    issues.push({
      path: ".codex-plugin/plugin.json",
      message: `"skills" must be a path string like "./skills/", not a list of objects.`,
    });
  }

  for (const key of ["mcpServers", "apps", "hooks"] as const) {
    const value = manifest[key];
    if (typeof value === "string" && !value.startsWith("./")) {
      issues.push({ path: ".codex-plugin/plugin.json", message: `"${key}" path must start with ./` });
    }
  }

  const skillFiles = Object.keys(files).filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(p));
  if (typeof manifest.skills === "string" && skillFiles.length === 0) {
    issues.push({ path: "skills/", message: "plugin.json points at skills, but no skills/*/SKILL.md files exist." });
  }

  for (const path of skillFiles) {
    const body = files[path];
    if (!body.trim().startsWith("---")) {
      issues.push({ path, message: "SKILL.md needs YAML frontmatter with name and description." });
      continue;
    }
    const end = body.indexOf("\n---", 3);
    const front = end >= 0 ? body.slice(3, end) : body;
    if (!/^name:\s+\S+/m.test(front)) issues.push({ path, message: "Frontmatter missing name." });
    if (!/^description:\s+\S+/m.test(front)) issues.push({ path, message: "Frontmatter missing description." });
  }

  return issues;
}
