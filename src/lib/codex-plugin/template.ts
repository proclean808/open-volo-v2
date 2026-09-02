/** Official Codex plugin template (OpenAI 2026). Skills-only, smallest valid pack. */

export const TEMPLATE_PLUGIN_JSON = `{
  "name": "platformula-codex-template",
  "version": "0.1.0",
  "description": "Custom Codex plugin template. Skills are operating contracts. Unknown work is omitted.",
  "author": {
    "name": "PlatFormula.ONE"
  },
  "license": "MIT",
  "keywords": ["codex", "skills", "fail-closed"],
  "skills": "./skills/",
  "interface": {
    "displayName": "PlatFormula Autopilot",
    "shortDescription": "Repo to Codex plugin",
    "longDescription": "Reads a repository, keeps only observed operations, and writes a Codex plugin Codex can install. Destructive and unknown operations are left out.",
    "developerName": "PlatFormula.ONE",
    "category": "Developer Tools",
    "capabilities": ["Read", "Write"],
    "defaultPrompt": [
      "Install this plugin and follow only the bundled skills.",
      "Do not invent commands that are not in a SKILL.md."
    ]
  }
}
`;

export const TEMPLATE_HELLO_SKILL = `---
name: hello
description: Confirm the plugin loaded. Does not touch the repository.
---

# Hello

You are running the PlatFormula Codex plugin.

1. Tell the user the plugin is loaded.
2. List the skill folders you can see under \`skills/\`.
3. Do not invent extra tools.
4. Do not write files until a skill for that write exists.
`;

export const TEMPLATE_FAIL_CLOSED_SKILL = `---
name: fail-closed
description: Unknown or blocked operations are unavailable. Do not invent them.
---

# Fail closed

## May

- Run operations that appear in a bundled SKILL.md.
- Ask for approval when a skill says approval is required.

## Must not

- Invent commands, endpoints, or tools.
- Treat documentation as proof a capability exists.
- Run delete, wipe, drop, root, or other destructive work unless a skill explicitly allowlists it.
- Report success without the evidence the skill names.
`;

export const TEMPLATE_MARKETPLACE = `{
  "name": "platformula-local",
  "interface": {
    "displayName": "PlatFormula plugins"
  },
  "plugins": [
    {
      "name": "platformula-codex-template",
      "source": {
        "source": "local",
        "path": "."
      },
      "policy": {
        "installation": "AVAILABLE",
        "authentication": "ON_INSTALL"
      },
      "category": "Developer Tools"
    }
  ]
}
`;

export const TEMPLATE_README = `# platformula-codex-template

This folder is a Codex plugin.

Required:

- \`.codex-plugin/plugin.json\` — name, version, description, skills path
- \`skills/<name>/SKILL.md\` — YAML frontmatter with name and description

Install locally in Codex by adding this folder as a plugin marketplace source, then enable the plugin.

Paths in plugin.json are relative to this folder and start with \`./\`.
`;

export const TEMPLATE_FILES: Record<string, string> = {
  ".codex-plugin/plugin.json": TEMPLATE_PLUGIN_JSON,
  "skills/hello/SKILL.md": TEMPLATE_HELLO_SKILL,
  "skills/fail-closed/SKILL.md": TEMPLATE_FAIL_CLOSED_SKILL,
  ".agents/plugins/marketplace.json": TEMPLATE_MARKETPLACE,
  "README.md": TEMPLATE_README,
};
