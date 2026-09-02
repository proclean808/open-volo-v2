---
name: repo-analyzer
description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.
---

# Repository Analyzer

## Preconditions

- Repository has been analyzed.
- Capability exists in capability-map.json with observed: true.
- Active host exposes the same capability.
- Policy is fail-closed.

## May

- Read files, AST, routes, schemas, workflows, dependencies.
- Emit Capability IR v0.1 as JSON.
- Record tree SHA-256 and mutation count (must be 0).

## Must not

- Patch, write, or delete target files.
- Invent capabilities that were not observed.
- Enable α Builder.

## Success

Evidence bundle is complete. Exit code captured. No invented operations.

## Prohibited

- Do not invent commands.
- Do not treat documentation as availability.
- Do not suppress failed tests.
- Do not approve, merge, publish, or deploy.
