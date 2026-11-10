import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

export const Route = createFileRoute("/foundry")({ component: FounderFoundry });

type Intake = { venture: string; audience: string; problem: string; solution: string; customer: string; advantage: string; business: string; ask: string };
const initial: Intake = { venture: "PlatFormula.One", audience: "Founders and investors", problem: "", solution: "", customer: "", advantage: "", business: "", ask: "" };
const fields: { key: keyof Intake; label: string; hint: string }[] = [
  { key: "venture", label: "Venture name", hint: "Company or project name" },
  { key: "audience", label: "Audience", hint: "Who will see this presentation?" },
  { key: "problem", label: "Problem", hint: "What is broken, costly, or missing?" },
  { key: "solution", label: "Solution", hint: "What will you build or deliver?" },
  { key: "customer", label: "Customer", hint: "Who uses it, and who pays?" },
  { key: "advantage", label: "Differentiation", hint: "Why this solution instead of alternatives?" },
  { key: "business", label: "Business model", hint: "How does the venture earn revenue?" },
  { key: "ask", label: "Next milestone / ask", hint: "What support or decision is needed?" },
];
const clean = (s: string) => s.trim() || "Not established — requires founder input.";
function makeDeck(v: Intake) {
  const slides: [string, string][] = [
    ["Venture", clean(v.venture) + "\n\nAudience: " + clean(v.audience)],
    ["The problem", clean(v.problem)],
    ["Our solution", clean(v.solution)],
    ["Target customer", clean(v.customer)],
    ["Why now / differentiation", clean(v.advantage)],
    ["Business model", clean(v.business)],
    ["Execution milestone", clean(v.ask)],
    ["Discussion", "Questions, diligence, and next steps."],
  ];
  return "# " + clean(v.venture) + " — Founder Presentation\n\n" +
    "> Draft derived only from founder-supplied fields. No market, revenue, traction, or technical claims have been independently verified.\n\n" +
    slides.map(([title, body], i) => "## " + (i + 1) + ". " + title + "\n\n" + body).join("\n\n---\n\n") +
    "\n\n## Evidence register\n\nAll statements are founder-provided. Attach sources and independent verification before investor distribution.\n";
}
function FounderFoundry() {
  const [form, setForm] = useState<Intake>(initial);
  const [loaded, setLoaded] = useState(false);
  const [showDeck, setShowDeck] = useState(false);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("pf1.foundry.intake.v1");
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const record = parsed as Record<string, unknown>;
          setForm(Object.fromEntries(fields.map(({key}) => [key, typeof record[key] === "string" ? record[key] : initial[key]])) as Intake);
        }
      }
    } catch { /* Invalid local draft is ignored. */ }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) window.localStorage.setItem("pf1.foundry.intake.v1", JSON.stringify(form));
  }, [form, loaded]);
  const markdown = useMemo(() => makeDeck(form), [form]);
  function download() {
    const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (form.venture.trim().replace(/[^a-z0-9-_]+/gi, "-") || "venture") + "-founder-deck.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
  return (
    <main className="mx-auto max-w-5xl space-y-6">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">PlatFormula.One / Agentic Foundry</p>
        <h1 className="text-3xl font-semibold">From founder input to a presentation</h1>
        <p className="text-sm text-muted-foreground">A working, local-first vertical slice: enter venture facts, preview an eight-section presentation, and export Markdown. Nothing is fabricated or sent to an AI provider.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-xl border border-border p-5" aria-label="Founder intake">
          <h2 className="text-xl font-semibold">01 — Founder intake</h2>
          {fields.map(({ key, label, hint }) => (
            <label key={key} className="block space-y-1.5">
              <span className="text-sm font-medium">{label}</span>
              {key === "venture" || key === "audience" ? (
                <input className="w-full rounded-md border border-border bg-background p-3 text-sm" value={form[key]} placeholder={hint} onChange={e => setForm(prev => ({...prev, [key]: e.target.value}))} />
              ) : (
                <textarea className="min-h-20 w-full rounded-md border border-border bg-background p-3 text-sm" value={form[key]} placeholder={hint} onChange={e => setForm(prev => ({...prev, [key]: e.target.value}))} />
              )}
            </label>
          ))}
        </section>
        <section className="space-y-4 rounded-xl border border-border p-5">
          <h2 className="text-xl font-semibold">02 — Presentation output</h2>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setShowDeck(v => !v)} className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">{showDeck ? "Hide preview" : "Generate preview"}</button>
            <button type="button" onClick={download} className="rounded-md border border-border px-4 py-2 text-sm">Export .md</button>
            <button type="button" onClick={() => navigator.clipboard?.writeText(markdown)} className="rounded-md border border-border px-4 py-2 text-sm">Copy presentation</button>
          </div>
          <p className="text-xs text-muted-foreground">Saved locally in this browser. Not synchronized across devices. Presentation content is founder-supplied and unverified.</p>
          {showDeck ? <pre className="max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-lg bg-muted p-4 text-sm">{markdown}</pre> :
            <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">Fill the fields, then generate a presentation preview.</div>}
        </section>
      </div>
    </main>
  );
}
