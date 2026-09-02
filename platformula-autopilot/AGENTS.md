# AGENTS.md — platformula-autopilot

Capability IR is the source of truth.

- Fail closed. UNKNOWN is UNAVAILABLE.
- Analyzer is read-only. Never mutate the target tree.
- α Builder, β Verifier, and Logic Lattice stay LOCKED until the analyzer gate holds.
- ChatGPT plugin program is retained.
- Codex plugin program is retained.
- Do not invent commands. Execute only observed allowlisted operations.
