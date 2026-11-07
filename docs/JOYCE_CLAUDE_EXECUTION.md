# EXECUTE: Joyce — AI-native PlatFormula.One
Date: 2026-11-07, America/Los_Angeles
Deliverable status: implementation handoff with an initial implementation on build/joyce-voice-agent. See docs/JOYCE_IMPLEMENTATION_STATUS.md for tested scope and remaining blockers.

## Assignment
Implement Joyce inside the existing PlatFormula.One founder product. Joyce is the conversational operating agent: she hears founder intent, reasons, retrieves company context, executes authorized tools, saves outcomes, and speaks the result. Build the working product, not a design-only response. The user explicitly authorized this handoff to Claude.

Gemini 4 is the required reasoning engine. This requirement constrains the implementation agent's choice of model; it does not reduce Joyce to a draft-only assistant. Joyce must perform useful actions within the user's authorization.

## Verified repository and starting point
- Repository: https://github.com/proclean808/open-volo-v2
- Product base: chatgpt/platformula-founder-series-mvp
- Inspected base commit: e1aef72b8acca3367d6ec3220ce10253538dfe5c
- Handoff branch: claude/joyce-ai-native-handoff (based on that product commit).
- Root src/routes/index.tsx mounts CommandCenter from src/components/venture/workspace.tsx.
- That workspace exports CommandCenter, VentureBlueprint, StackCompiler, ExecutionRoom, EvidenceMemory, PrimitiveRegistry and CapitalPrograms.
- VentureBlueprint presently uses local React state for editable textareas. That is not a persistent intake or an agent.
- src/lib/venture/model.ts provides existing venture fixtures; do not treat them as actual founder evidence.
- src/lib/db.ts supports server-side Postgres via DATABASE_URL; its PGLite fallback is in-memory. In-memory data is not proof of durable company memory.
- Existing auth guards include SecureView, useCurrentUserState and server-side auth middleware. UI guards alone are insufficient.
- Stack is React 19 / TanStack Start / TypeScript / Vite. Reuse it.
- Other repository proclean808/PlatFormula-One-v2 exists, but its current deployment relationship was not verified. Do not scatter this change across both repositories.
- The isolated Python recovery demo in Baseline is not the product. Do not embed or deploy that standalone server as Joyce.

Read this branch's AGENTS.md and applicable scoped instructions in full. Inspect current auth/data conventions and deployment binding before edits. Preserve existing work and production deployment. Make a child implementation branch or continue this dedicated branch. Do not merge or promote production automatically.

## The product interaction
1. Founder opens the product and uses one explicit microphone/session control for Android microphone and playback permission.
2. The first audible line is exactly: "Welcome to PlatFormula One, a B2B AI-Native Startup Accelerator Program and Voice Driven Venture Vibe Studio" Do not render this sentence on screen. After the welcome, Joyce introduces herself briefly and invites the founder to speak.
3. Founder speaks a free-form objective. Joyce extracts company identity, founder identity, problem, customer, stage, resources, constraints and intended outcome.
4. Ask only for material missing information, one short spoken turn at a time. Do not walk through a fixed form or demand typing.
5. Joyce summarizes the interpreted intent aloud. Founder can correct it by speaking; maintain versioned corrections.
6. Save the structured company profile and conversation memory under the authenticated company's ownership.
7. Joyce builds the company-specific operating agent configuration, drafts an initial pitch grounded in that profile, and creates the first useful work item.
8. Founder asks investor questions by voice. Joyce retrieves relevant company evidence before answering. State absent evidence plainly; do not invent traction, valuation, customers or investor interest.
9. Founder can say "stop," interrupt speech, resume a session, correct a fact or ask Joyce to perform an authorized action.
10. On reopening, Joyce retrieves the saved company and continues; she must not restart onboarding unnecessarily.

The default opening has no visible written greeting, chat bubbles, text fields, transcript, dashboard cards or explanatory copy. Convey listening, reasoning, speaking and action progress through a coherent restrained animated visual system. Provide an accessible session/interrupt control and a discreet bottom accessibility control. All icon controls need programmatic names and visible keyboard focus; absence of visible prose must never remove screen-reader semantics. The founder hears the experience from its beginning. Do not introduce another persona.

Art direction: an immersive, premium, mobile-first entrance with depth, intentional negative space, a single sculptural voice presence, restrained luminous color, and animation driven by actual input/output levels and true runtime state. No random decorative telemetry. Avoid generic chatbot styling, bouncing typing dots, stock avatars and a wall of gradient cards. Use existing brand assets where present. Provide reduced-motion alternatives. Audio should feel immediate, intelligible, consistent and interruptible; do not bury speech beneath background music.

The bottom accessibility menu exposes text equivalents/transcript, typed input, audio pause/mute and volume, reduced motion, contrast and screen-reader help. Persist user preferences and make them available before speech begins. A returning user's chosen text mode is respected. Accessibility is a functioning alternative interaction path, not an ornamental menu. Test keyboard operation, TalkBack, focus order, touch target size, contrast and speech/audio overlap. Do not claim legal compliance from a menu alone.

Chrome may block audible playback on a first visit until a user gesture. Attempt playback only where allowed; handle play() rejection and suspended AudioContext. If blocked, use one obvious accessible session control whose tap starts the exact spoken welcome and permits microphone consent. No fake autoplay, browser-security bypass, silent failure or written replacement greeting. Test first visit and return visit on actual Android Chrome/PWA; record which required a gesture. Native/installed-app behavior must be verified separately.

Primary sources for these implementation requirements:
- https://developer.chrome.com/blog/autoplay/
- https://www.chromium.org/audio-video/autoplay/
- https://www.w3.org/WAI/WCAG21/Understanding/audio-control
- https://www.w3.org/WAI/WCAG21/Understanding/audio-only-and-video-only-prerecorded
- https://www.w3.org/TR/WCAG22/

## Model and audio integration
Required reasoning model: gemini-4-argon. Verify this identifier and entitlement using current Google documentation and an authorized credential route. Record the actual provider-reported model, request ID and outcome. A model saying "I am Gemini 4" is not identity evidence.

Official references inspected:
- https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/get-started-with-gemini-4?hl=en
- https://firebase.google.com/docs/ai-logic/models
- https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/
- https://github.com/google-gemini/gemini-cli/blob/main/README.md
- https://ai.google.dev/gemini-api/docs/live

Do not assume a Gemini consumer subscription supplies production API entitlement. The inspected Google CLI README says Gemini CLI is Enterprise Code Assist-oriented and points individual/Google AI accounts and Gemini 4 users to Antigravity CLI. Phone observations found Gemini CLI installed but no configured model, oauth-personal selected, and no oauth_creds.json at its conventional path. This does not prove that every credential store is empty. Antigravity executable was not found in the tested login PATH. Do not fake authentication.

Use the existing authorized server-side provider path if it is available. Keep credentials server-only; do not put long-lived keys in browser code, VITE_* variables, repository files, logs or screenshots. Do not copy CLI/consumer session tokens into the app. Do not activate billing or buy a service.

Treat voice transport and reasoning model as separate capabilities. Verify whether the account's Gemini 4 endpoint supports the required audio modes before selecting a transport. If it is text-output-only, implement an explicitly documented speech recognition -> Gemini 4 reasoning/tool loop -> speech output pipeline using an already authorized speech capability. Never relabel another Live model as Gemini 4 or silently replace the reasoning engine. If an additional speech provider or model is necessary and not already authorized, prepare the adapter and identify that exact missing dependency.

Prefer streaming with interruption and cancellation. Stop playback immediately on user interruption; abort superseded generation and avoid executing stale tool calls. Handle Android permission denial, audio route changes, earbud disconnects, app backgrounding and network loss explicitly. Never claim background listening works without device proof.

## Suggested integration surfaces
Existing files below are observed; new paths below are proposals. Adapt to scoped instructions.
- src/components/venture/workspace.tsx: mount Joyce as the primary founder operating surface; preserve useful existing workspace views.
- src/components/venture/joyce-session.tsx (new): microphone, playback, interruption and compact state.
- src/lib/joyce/types.ts (new): company profile, session, turn, source, agent config, tool call and receipt schemas.
- src/lib/joyce/runtime.server.ts (new): Gemini 4 adapter, bounded tool loop, cancellation and model receipts.
- src/lib/joyce/tools.server.ts (new): validated business tools with authenticated ownership.
- src/lib/joyce/memory.server.ts (new): company-scoped retrieval and versioned persistence.
- src/routes/api/joyce/* (new): use this branch's actual TanStack route/server-function conventions, not a second server or assumed framework.
- migrations/<next-unused-number>_joyce.sql (new): extend existing migration conventions; inspect filename allocation first.
- tests: follow the repository's existing scripts and add focused Joyce integration/acceptance coverage.

Keep runtime credentials, transport session creation and provider calls in server-only modules. Establish a shared data contract before splitting work.

## Useful tools Joyce must actually execute
Implement a bounded tool registry, not arbitrary generated shell execution:
- readCompanyProfile
- updateCompanyProfile (versioned; spoken corrections persist)
- retrieveCompanyEvidence
- saveCompanyEvidence (source, timestamp and claim attribution)
- configureCompanyAgent (company-specific objective, tools, constraints and memory)
- generatePitchNarrative (grounded artifact saved to the company)
- createWorkItem and readWorkItems
- inspectActionReceipt

Validate tool arguments server-side. Derive company/user scope from verified auth, never from a client-provided owner ID. Give each mutation an idempotency key and receipt. If more authority is required, request the exact action's approval; do not blanket-restrict Joyce to drafts. Existing authorization for reversible company setup should not trigger repeated consent loops. Publishing, contacting people, payments and production changes remain subject to their actual authorization.

Persist profiles, versions, sessions, evidence, configurations, work items and receipts. Store provenance separately from model prose. Distinguish founder-stated facts from independently verified evidence. Minimize retained raw audio; do not retain it by default merely to prove speech worked.

## Execution order
1. Inspect repo instructions, package scripts, auth, migrations, deployment configuration and current working tree; record the base SHA.
2. Define the company/session/tool contracts and implement authenticated persistence.
3. Implement the pinned Gemini 4 adapter and explicit unavailable/auth/quota outcomes, with no silent model fallback.
4. Implement the actual tool loop and receipts. Bounded retries; cancellation; duplicate protection.
5. Wire the voice-first session to CommandCenter and the persisted venture profile.
6. Connect agent configuration, pitch and initial work item to the existing product views.
7. Run focused tests, repository checks and a real mobile voice acceptance session.
8. Commit and push the implementation branch; provide reviewable evidence and a preview only if already authorized by the task/environment.

Do not block repo implementation on restoring the second phone. Continue with available desktop/browser tests and report device-only gaps separately.

## Acceptance: evidence required
- Exact opening greeting is audible and absent from the default visual surface; the bottom accessibility menu offers a functional equivalent text path.\n- First-visit autoplay refusal, microphone permission, interrupt, TalkBack and reduced-motion paths are tested.\n- Spoken onboarding completes without typing: company profile, company-specific agent config, saved pitch and first work item exist.
- Spoken correction changes the persisted profile; reopening retrieves the correction.
- Actual Gemini 4 provider receipt is captured with secrets redacted.
- Model outputs select tools; real tool results return to the model; Joyce speaks the verified outcome.
- Grounded investor question cites stored sources internally; unsupported revenue question yields an explicit evidence gap.
- Owner A cannot read or alter Owner B's company; unauthenticated calls fail.
- Retried tool call does not create duplicate work items or profile writes.
- Interrupting playback stops speech; cancelled/superseded turns cannot commit a pending action.
- Microphone denial, provider outage, missing credential and model-unavailable paths produce a clear recoverable state, never fake success.
- Company memory survives a process restart on the actual durable backend. Do not count local React state or in-memory PGLite as this test.
- Typecheck, tests, auth invariant and production build pass. Inspect package scripts first: npm run build also runs migrations, so point validation at an isolated test database, never an unknown production DATABASE_URL.
- Mobile and desktop rendering pass; production build renders, not just the dev server.
- S25 and S26 voice sessions are tested when each is reachable; otherwise mark the specific device test pending.
- Provide branch, commit SHA, changed files, commands, exit codes, screenshots/recording with consent where relevant, model receipt, tool receipts and exact unresolved blockers.

## Handoff completion rule
This document is a plan, not evidence that Joyce is implemented or that Gemini 4 access works. Claude must finish the implementation and verified product loop, or return the exact tested entitlement/connectivity blocker while preserving completed work.

