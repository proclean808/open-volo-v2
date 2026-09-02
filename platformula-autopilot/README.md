# platformula-autopilot

PlatFormula.ONE Autopilot — repository-to-agent compiler.

Ingest a repository, discover observed capabilities, compile those into
portable Codex / ChatGPT / MCP / Skill contracts. Capability IR is the
single source of truth. UNKNOWN fails closed.

## Analyzer MVP (this gate)

```
python -m autopilot analyze ./target --policy read-only --json
```

The analyzer is read-only. It does not patch the target. α Builder, β
Verifier, Logic Lattice, and assimilate are LOCKED until this gate holds.

ChatGPT plugin program is retained (`.well-known/ai-plugin.json`).
Codex plugin program is retained (`.codex-plugin/plugin.json`).

## Sequence

1. Capability schema
2. Repository analyzer
3. Python AST analyzer
4. JavaScript and TypeScript analyzer
5. Command and workflow discovery
6. Capability classification
7. Capability IR serialization
8. Read-only policy enforcement
9. Analyzer CLI
10. Golden-fixture tests
