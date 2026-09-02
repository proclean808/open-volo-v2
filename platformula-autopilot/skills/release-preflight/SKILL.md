---
name: release-preflight
description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.
---

# Release Preflight

## Preconditions

- Repository has been analyzed.
- Capability exists in capability-map.json with observed: true.
- Active host exposes the same capability.
- Policy is fail-closed.

## May

- Require Logic Lattice ACCEPT.
- Normalize file order, timestamps, JSON, and ZIP metadata.
- Emit SHA256SUMS, MANIFEST.json, PROVENANCE.json.

## Must not

- Substitute hashes for tests.
- Package before verification.

## Success

Evidence bundle is complete. Exit code captured. No invented operations.

## Prohibited

- Do not invent commands.
- Do not treat documentation as availability.
- Do not suppress failed tests.
- Do not approve, merge, publish, or deploy.
