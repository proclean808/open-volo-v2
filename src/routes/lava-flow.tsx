import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/lava-flow")({ component: LavaFlow });

type Message = { role: "visitor" | "guide"; text: string; at: string };
type Handoff = { name: string; contact: string; question: string; requestedAt: string };
const KEY = "platformula.lava-flow.v1";
const tabs = ["Overview", "MVP", "Evidence", "Pitch", "PDF", "Guide"] as const;
type Tab = typeof tabs[number];
const defaultProject = {
  name: "PlatFormula.One Interfactive",
  summary: "A detachable, shareable, interactive venture artifact: concept, working demonstration, evidence, pitch, and a persistent guide in one portable experience.",
  demo: "Demonstration placeholder — connect a verified deployed MVP URL before publishing.",
  evidence: "No independently verified build or deployment receipts have been attached.",
  pitch: "Founders should deliver the product experience itself, not only a static slide deck.",
  pdf: "PDF is one optional export surface. Use Print / Save as PDF for this artifact.",
};
function load<T,>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
function LavaFlow() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [project, setProject] = useState(defaultProject);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [handoff, setHandoff] = useState<Handoff[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => {
    setProject(load(KEY + ".project", defaultProject));
    setMessages(load(KEY + ".messages", []));
    setHandoff(load(KEY + ".handoffs", []));
  }, []);
  useEffect(() => { localStorage.setItem(KEY + ".project", JSON.stringify(project)); }, [project]);
  useEffect(() => { localStorage.setItem(KEY + ".messages", JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem(KEY + ".handoffs", JSON.stringify(handoff)); }, [handoff]);
  const exportData = () => {
    const payload = { schema: "platformula.interfactive.v1", exportedAt: new Date().toISOString(), project, messages, handoff, verification: { agentConnected: false, humanHandoffConnected: false, evidenceVerified: false } };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "interfactive-export.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const ask = () => {
    const text = draft.trim(); if (!text) return;
    const at = new Date().toISOString();
    const answer = "This portable preview stores your question, but no live model is connected. A project-specific agent must retrieve verified project context before answering. Use the human handoff form for a founder/team response.";
    setMessages(prev => [...prev, { role: "visitor", text, at }, { role: "guide", text: answer, at }]);
    setDraft(""); setStatus("Question saved locally; live agent not connected.");
  };
  const requestHuman = () => {
    if (!contact.trim() || !question.trim()) { setStatus("Contact and question are required."); return; }
    const item = { name: name.trim(), contact: contact.trim(), question: question.trim(), requestedAt: new Date().toISOString() };
    setHandoff(prev => [...prev, item]); setQuestion(""); setStatus("Handoff saved on this device only. Export JSON to deliver it to the team; no notification was sent.");
  };
  const textBox = (value: string, key: keyof typeof defaultProject) => <textarea aria-label={key} value={value} onChange={e => setProject(p => ({ ...p, [key]: e.target.value }))} rows={5} className="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-sm text-white" />;
  return <main className="mx-auto max-w-5xl space-y-5 p-5 text-white">
    <header className="space-y-2">
      <p className="text-xs uppercase tracking-widest text-cyan-300">PlatFormula.One / Interfactive</p>
      <h1 className="text-3xl font-bold">AVA Lava Flow</h1>
      <p className="text-sm text-white/70">Portable guided artifact · Visitor human-in-the-loop · Team human-in-the-loop · Model-independent agent contract</p>
      <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">Prototype: local persistence only. No live AI, team notification, deployed MVP, or independent verification is claimed.</p>
    </header>
    <div className="flex flex-wrap gap-2">{tabs.map(t => <button key={t} onClick={() => setTab(t)} aria-pressed={tab===t} className={`rounded-full border px-4 py-2 text-sm ${tab===t ? "border-cyan-400 bg-cyan-400/20" : "border-white/20"}`}>{t}</button>)}</div>
    <section className="rounded-xl border border-white/20 bg-white/5 p-5">
      {tab === "Overview" && <div className="space-y-3"><label className="block text-sm">Artifact name<input aria-label="Artifact name" className="mt-2 w-full rounded-lg border border-white/20 bg-black/30 p-3" value={project.name} onChange={e=>setProject(p=>({...p,name:e.target.value}))}/></label>{textBox(project.summary,"summary")}</div>}
      {tab === "MVP" && <div className="space-y-2"><h2 className="font-semibold">Working demonstration / endpoint</h2>{textBox(project.demo,"demo")}</div>}
      {tab === "Evidence" && <div className="space-y-2"><h2 className="font-semibold">Receipts and verification</h2>{textBox(project.evidence,"evidence")}</div>}
      {tab === "Pitch" && <div className="space-y-2"><h2 className="font-semibold">Founder pitch</h2>{textBox(project.pitch,"pitch")}</div>}
      {tab === "PDF" && <div className="space-y-3"><p>{project.pdf}</p><button onClick={()=>window.print()} className="rounded-lg bg-cyan-600 px-4 py-2">Print / Save PDF</button></div>}
      {tab === "Guide" && <div className="space-y-4">
        <h2 className="font-semibold">Persistent project guide</h2>
        <p className="text-sm text-white/60">The production guide must hydrate from project-scoped, permissioned sources, cite its evidence, and escalate to a person when needed.</p>
        <div aria-live="polite" className="max-h-72 space-y-2 overflow-auto">{messages.map((m,i)=><div key={i} className="rounded-lg bg-black/30 p-3 text-sm"><strong>{m.role==="visitor"?"Visitor":"Guide"}:</strong> {m.text}</div>)}</div>
        <div className="flex gap-2"><input aria-label="Ask the guide" className="min-w-0 flex-1 rounded-lg border border-white/20 bg-black/30 p-3" value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")ask();}} placeholder="Ask about this project"/><button onClick={ask} className="rounded-lg bg-cyan-600 px-4">Ask</button></div>
        <div className="space-y-2 border-t border-white/20 pt-4"><h3 className="font-semibold">Request a human from the PlatFormula team</h3><input aria-label="Your name" placeholder="Name (optional)" value={name} onChange={e=>setName(e.target.value)} className="w-full rounded-lg border border-white/20 bg-black/30 p-3"/><input aria-label="Contact information" placeholder="Email or contact address" value={contact} onChange={e=>setContact(e.target.value)} className="w-full rounded-lg border border-white/20 bg-black/30 p-3"/><textarea aria-label="Handoff question" placeholder="What do you need help with?" value={question} onChange={e=>setQuestion(e.target.value)} className="w-full rounded-lg border border-white/20 bg-black/30 p-3"/><button onClick={requestHuman} className="rounded-lg bg-cyan-600 px-4 py-2">Save handoff request</button></div>
      </div>}
    </section>
    <footer className="flex flex-wrap items-center gap-3"><button onClick={exportData} className="rounded-lg border border-cyan-400 px-4 py-2 text-sm">Export complete artifact JSON</button><span role="status" className="text-xs text-white/70">{status}</span></footer>
  </main>;
}
