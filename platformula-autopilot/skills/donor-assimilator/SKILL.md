---
name: donor-assimilator
description: Atomic operating contract. Do not invent commands. Unknown is UNAVAILABLE.
---

# Donor Assimilator

## Preconditions

- Repository has been analyzed.
- Capability exists in capability-map.json with observed: true.
- Active host exposes the same capability.
- Policy is fail-closed.

## May

- Inspect license, extract capabilities, score modules.
- Return ASSIMILATE, WRAP, REFERENCE, or REJECT.

## Must not

- Copy a vendor product wholesale.
- Integrate a repository merely because it exists.

## Success

Evidence bundle is complete. Exit code captured. No invented operations.

## Prohibited

- Do not invent commands.
- Do not treat documentation as availability.
- Do not suppress failed tests.
- Do not approve, merge, publish, or deploy.
