# Quantum Loop — donor reconnaissance and execution boundary

Recorded: 2026-11-14 (America/Los_Angeles). Coined by founder during this conversation; exact utterance time not independently available.
Status: RESEARCHED / NOT INTEGRATED. Internal architecture name only, pending trademark clearance.

## Mission
Model-independent council (OpenAI, Grok, Anthropic, Gemini, Mistral, DeepSeek, Perplexity, local Qwen) routes work to capability-declared executors. No model's self-reported inability may be interpreted as a device failure. Every external mutation requires authorization and a verifiable receipt.

## Open-source donors (inspect licensing, security, freshness before adopting)
- OpenWOP: https://openwop.dev/ — host-neutral workflow contracts, approval, event logs, replay, conformance; published code Apache-2.0, specification CC BY 4.0. Candidate for orchestration contract.
- OpenDraco: https://github.com/OpenDraco/OpenDraco — configurable agent graphs compiled to LangGraph, evaluation and execution traces. Candidate for multi-model topology, not phone control.
- AgentShip: https://github.com/Agent-Ship/agent-ship — declarative agent harness with LangGraph and LiteLLM. Candidate for model-provider routing.
- Zafiro: https://github.com/niki914/zafiro — Android agent using Accessibility/Shizuku; BYOK provider support, visible pointer, shell. Candidate for on-screen phone adapter; unverified on S25/S26.
- DroidBridge: https://github.com/zephyr7030/DroidBridge — on-device Android MCP service, accessibility/Shizuku, visual actions and automation. Candidate device adapter; permissions and security review required.
- stayturgid: https://github.com/djbclark/stayturgid — wireless ADB/Shizuku/SSH recovery, including native agent. Candidate watchdog/recovery.
- Shizuku: https://github.com/RikkaApps/Shizuku — privileged Android API bridge; Apache-2.0 code with branding restrictions.
- ShizukuPlus: https://github.com/thejaustin/ShizukuPlus — additional device-control APIs.

## Narrow build slice
1. Define a JSON capability manifest per provider and device: capabilities, health, required authorization, transport, evidence method.
2. Route only to an adapter advertising the required capability; fail closed when none qualifies.
3. Implement one authorized read-only S25 shell operation and record its actual exit code, timestamp, and output digest.
4. Reproduce on S26 only after connectivity and permissions are verified.
5. Build CI tests for refusal classification, fallback routing, authorization and truthful verification.
6. Resolve the existing Vercel build failures before declaring any browser demo ready.

## Brand collision
- https://qloop.ai/ currently uses 'Quantum Loop' for an autonomous marketing agent.
- https://www.trademarkia.com/qloop-97690572 reports a live registered QLOOP mark. Independent trademark clearance needed; do not claim exclusivity.

## Guardrails
Observed != Proposed != Authorized != Executed != Verified. A hash of generated text is not evidence that external tasks ran. Do not mark a phone action complete without an independent observation.
