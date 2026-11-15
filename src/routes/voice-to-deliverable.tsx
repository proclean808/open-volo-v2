import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/voice-to-deliverable")({ component: VoiceToDeliverable });

type Phase = "REQUESTED" | "PLANNED" | "AWAITING_AUTHORIZATION" | "AUTHORIZED" | "EXECUTING" | "VERIFYING" | "VERIFIED" | "FAILED";
const SpeechRecognitionConstructor = () => {
  if (typeof window === "undefined") return undefined;
  const w = window as typeof window & { SpeechRecognition?: new () => SpeechRecognitionLike; webkitSpeechRecognition?: new () => SpeechRecognitionLike };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};
type SpeechRecognitionLike = {
  lang: string; interimResults: boolean;
  onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
};

function VoiceToDeliverable() {
  const [objective, setObjective] = useState("");
  const [phase, setPhase] = useState<Phase>("REQUESTED");
  const [artifact, setArtifact] = useState("");
  const [digest, setDigest] = useState("");
  const [error, setError] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const canRecord = Boolean(SpeechRecognitionConstructor());
  const plan = objective.trim() ? [
    "Capture the founder objective exactly as stated.",
    "Produce a locally generated, structured execution brief with acceptance criteria.",
    "Calculate SHA-256 evidence digest and make the brief downloadable.",
    "No remote agent, device, account, or third-party service will be contacted."
  ] : [];

  function capture() {
    const Constructor = SpeechRecognitionConstructor();
    if (!Constructor) { setError("Browser speech recognition unavailable. Type your objective instead."); return; }
    const recognizer = new Constructor();
    recognizer.lang = "en-US";
    recognizer.interimResults = false;
    recognizer.onresult = (event) => { setObjective(event.results[0][0].transcript); setPhase("REQUESTED"); setAuthorized(false); setCapturing(false); };
    recognizer.onerror = (event) => { setError("Microphone transcription failed: " + event.error); setCapturing(false); };
    try { setError(""); setCapturing(true); recognizer.start(); } catch { setCapturing(false); setError("Microphone could not start."); }
  }

  async function execute() {
    if (!authorized || phase !== "AUTHORIZED" || !objective.trim()) return;
    setPhase("EXECUTING");
    try {
      const now = new Date().toISOString();
      const document = [
        "# Founder Execution Brief", "", "Generated: " + now,
        "Source: founder-authorized browser session", "",
        "## Objective", objective.trim(), "",
        "## Execution contract",
        "- Intent captured from the user.",
        "- No external actions authorized or performed.",
        "- Deliverable: local Markdown execution brief.", "",
        "## Acceptance criteria",
        "- The objective is preserved verbatim.",
        "- The deliverable is downloadable.",
        "- A SHA-256 digest verifies the deliverable bytes.", "",
        "## Follow-on execution", 
        "Integrate a separately authenticated execution adapter and independent verifier before marking any external work complete.", ""
      ].join("\n");
      setPhase("VERIFYING");
      const bytes = new TextEncoder().encode(document);
      const hash = await crypto.subtle.digest("SHA-256", bytes);
      const hex = Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
      if (!document.includes(objective.trim()) || !hex) throw new Error("Verification failed");
      setArtifact(document); setDigest(hex); setPhase("VERIFIED");
    } catch (e) { setError(e instanceof Error ? e.message : "Execution failed"); setPhase("FAILED"); }
  }

  function download() {
    if (phase !== "VERIFIED" || !artifact) return;
    const url = URL.createObjectURL(new Blob([artifact], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "founder-execution-brief.md"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <main className="mx-auto max-w-3xl space-y-6 px-5 py-10">
    <p className="text-xs uppercase tracking-widest text-muted-foreground">PlatFormula.One · SI execution intake</p>
    <h1 className="text-4xl font-semibold">Speak it. Specify it. Ship a verified brief.</h1>
    <p className="text-sm text-muted-foreground">First real transaction: microphone or typed intent → explicit authorization → downloadable, SHA-256-verified artifact. External execution is not connected yet.</p>
    <div className="rounded-xl border p-5 space-y-4">
      <div className="flex items-center justify-between gap-3"><strong>Founder objective</strong><span className="text-xs font-mono">{phase}</span></div>
      <button type="button" onClick={capture} disabled={!canRecord || capturing} className="rounded-lg bg-foreground px-4 py-2 text-background disabled:opacity-40">{capturing ? "Listening…" : "Use microphone"}</button>
      {!canRecord && <p className="text-xs">Speech recognition is not available in this browser. Typed input works.</p>}
      <textarea aria-label="Founder objective" className="w-full rounded-lg border bg-background p-3 min-h-32" value={objective} onChange={e => { setObjective(e.target.value); setAuthorized(false); setPhase("REQUESTED"); setArtifact(""); setDigest(""); }} placeholder="Describe what you want to build or accomplish." />
      <button className="rounded-lg border px-4 py-2 disabled:opacity-40" disabled={!objective.trim()} onClick={() => { setPhase("PLANNED"); setAuthorized(false); setError(""); }}>Generate execution contract</button>
    </div>
    {(phase !== "REQUESTED") && <section className="rounded-xl border p-5 space-y-3">
      <h2 className="font-semibold">Execution contract</h2>
      <ol className="list-decimal pl-6 text-sm space-y-1">{plan.map(x => <li key={x}>{x}</li>)}</ol>
      {phase === "PLANNED" && <button className="rounded-lg border px-4 py-2" onClick={() => setPhase("AWAITING_AUTHORIZATION")}>Review authorization</button>}
      {phase === "AWAITING_AUTHORIZATION" && <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={authorized} onChange={e => { setAuthorized(e.target.checked); setPhase(e.target.checked ? "AUTHORIZED" : "AWAITING_AUTHORIZATION"); }} />Authorize local artifact generation only; no external actions</label>}
      {phase === "AUTHORIZED" && <button className="rounded-lg bg-foreground px-4 py-2 text-background" onClick={execute}>Execute and verify</button>}
      {phase === "VERIFIED" && <div className="space-y-3"><p className="text-sm">Verified local deliverable. No remote work claimed.</p><p className="break-all text-xs font-mono">SHA-256: {digest}</p><button className="rounded-lg bg-foreground px-4 py-2 text-background" onClick={download}>Download verified brief</button><pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-secondary p-3 text-xs">{artifact}</pre></div>}
    </section>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  </main>;
}
