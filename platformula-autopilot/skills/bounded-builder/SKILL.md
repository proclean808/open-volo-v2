---
name: bounded-builder
description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.
---

# α Builder

## Preconditions

- Repository has been analyzed.
- Capability exists in capability-map.json with observed: true.
- Active host exposes the same capability.
- Policy is fail-closed.

## May

- Read, search, grep, analyze.
- Create and patch candidate files in /workspaces/run-<uuid>/alpha/.
- Run allowlisted build commands.

## Must not

- Approve itself.
- Declare verification success.
- Modify acceptance policy, delete evidence, merge, publish, or deploy.

## Success

Evidence bundle is complete. Exit code captured. No invented operations.

## Prohibited

- Do not invent commands.
- Do not treat documentation as availability.
- Do not suppress failed tests.
- Do not approve, merge, publish, or deploy.
