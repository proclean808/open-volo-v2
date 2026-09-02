---
name: capability-compiler
description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.
---

# Capability Compiler

## Preconditions

- Repository has been analyzed.
- Capability exists in capability-map.json with observed: true.
- Active host exposes the same capability.
- Policy is fail-closed.

## May

- Compile IR into Codex plugin, ChatGPT ai-plugin.json, MCP tools, OpenAPI, AGENTS.md, and atomic skills.
- Preserve approval and classification from IR.

## Must not

- Compile undocumented operations.
- Weaken BLOCKED to SAFE.
- Claim host mode FULL without observation.

## Success

Evidence bundle is complete. Exit code captured. No invented operations.

## Prohibited

- Do not invent commands.
- Do not treat documentation as availability.
- Do not suppress failed tests.
- Do not approve, merge, publish, or deploy.
