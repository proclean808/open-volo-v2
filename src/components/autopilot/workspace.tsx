import { useMemo, useState } from "react";
import { Check, Copy, Lock } from "lucide-react";
import { DONORS } from "@/lib/autopilot/fixtures";
import { FACTORY_FILES, FACTORY_TREE, LOCKED_MODULES } from "@/lib/autopilot/factory";
import { useAutopilot } from "@/lib/autopilot/store";
import type { Approval, Capability, StageState } from "@/lib/autopilot/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kpi } from "@/components/lab/primitives";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function approvalVariant(a: Approval): "ok" | "warn" | "danger" | "default" {
  if (a === "SAFE") return "ok";
  if (a === "APPROVAL_REQUIRED") return "warn";
  if (a === "BLOCKED" || a === "UNKNOWN") return "danger";
  return "default";
}

function stageTone(state: StageState): string {
  if (state === "pass") return "text-ok";
  if (state === "reject") return "text-destructive";
  if (state === "locked") return "text-subtle";
  return "text-muted-foreground";
}

function Pipeline() {
  const map = useAutopilot((s) => s.map);
  const stages = ["analyzer", "ir", "classify", "compile", "builder", "verifier", "lattice", "package"] as const;
  const states = Object.fromEntries(stages.map(id => [id, map && ["analyzer", "ir", "classify"].includes(id) ? "pass" : "pending"])) as Record<string, StageState>;
  return (
    <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      {stages.map((id, i) => (
        <li key={id} className="rounded-lg bg-secondary px-3 py-3">
          <p className="font-mono text-xs tracking-wide text-subtle uppercase">
            {String(i + 1).padStart(2, "0")}
          </p>
          <p className="mt-1 text-sm font-medium">{id}</p>
          <p className={cn("mt-0.5 font-mono text-xs tracking-wide uppercase", stageTone(states[id]))}>
            {states[id]}
          </p>
        </li>
      ))}
    </ol>
  );
}

function CapabilityRow({ cap, active, onSelect }: { cap: Capability; active: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "min-h-11 w-full rounded-lg px-3 py-3 text-left transition-colors duration-150",
        active ? "bg-card shadow-[0_0_0_1px_rgba(197,205,212,0.28)]" : "bg-secondary",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-subtle">{cap.id}</span>
        <Badge variant={approvalVariant(cap.approval)}>{cap.approval}</Badge>
      </div>
      <p className="mt-1 text-sm">{cap.name}</p>
      <p className="text-xs text-muted-foreground">
        {cap.classification.join(" · ")} · {cap.source.file}
        {cap.source.symbol ? `#${cap.source.symbol}` : ""}
      </p>
    </button>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={copied ? "Copied" : "Copy file"}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        });
      }}
    >
      {copied ? <Check /> : <Copy />}
      {copied ? "Copied" : "Copy"}
    </Button>
  );
}

function FilePane({
  files,
  order,
  selected,
  onSelect,
}: {
  files: Record<string, string>;
  order: string[];
  selected: string | null;
  onSelect: (path: string) => void;
}) {
  const path = selected && files[selected] ? selected : order[0];
  const body = path ? files[path] : "";
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]">
      <ul className="flex max-h-80 flex-col gap-1 overflow-auto lg:max-h-[28rem]">
        {order.map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              className={cn(
                "min-h-11 w-full rounded-md px-3 py-2 text-left font-mono text-xs",
                path === item ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-3">
          <CardTitle className="font-mono text-xs">{path}</CardTitle>
          {body ? <CopyButton text={body} /> : null}
        </CardHeader>
        <CardContent>
          <pre className="max-h-[28rem] overflow-auto rounded-lg bg-background p-3 font-mono text-xs leading-relaxed text-ok">
            {body}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}

export function AutopilotWorkspace() {
  const donorId = useAutopilot((s) => DONORS.find(d => d.name === s.sourceName)?.id ?? DONORS[0].id);
  const selectDonor = useAutopilot((s) => s.loadSample);
  const analyze = useAutopilot((s) => s.analyze);
  const runGoldens = useAutopilot((s) => s.runGoldens);
  const running = useAutopilot((s) => s.running);
  const map = useAutopilot((s) => s.map);
  const files = useAutopilot((s) => s.plugins);
  const selectedFile = useAutopilot((s) => s.selectedPlugin);
  const selectFile = useAutopilot((s) => s.setSelectedPlugin);
  const receipt = useAutopilot((s) => s.receipt);
  const golden = useAutopilot((s) => s.golden);
  const error = useAutopilot((s) => s.error);
  const compiled = useAutopilot((s) => s.compiled);
  const [factoryFile, setFactoryFile] = useState<string>(FACTORY_TREE[0]);

  const donor = DONORS.find((d) => d.id === donorId) ?? DONORS[0];
  const fileList = useMemo(() => Object.keys(files).sort(), [files]);
  const selectedCapId = selectedFile?.startsWith("cap:") ? selectedFile.slice(4) : null;
  const selectedCap = map?.capabilities.find((c) => c.id === selectedCapId) ?? map?.capabilities[0];

  const goldenPass = golden.length > 0 && golden.every((g) => g.pass);

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          PlatFormula.ONE
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">Autopilot</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Repository-to-agent compiler. Analyze a donor, emit Capability IR, then
          compile Codex plugin, ChatGPT plugin, MCP, and Skill adapters from that
          single graph. ChatGPT plugin program is retained. α Builder stays locked
          until this analyzer gate holds.
        </p>
      </div>

      <Pipeline />

      <div className="grid gap-3 scroll-mt-20 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end" id="autopilot-actions">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="donor">Donor repository</Label>
          <Select value={donorId} onValueChange={selectDonor}>
            <SelectTrigger id="donor" aria-label="Donor repository" className="scroll-mt-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DONORS.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">{donor.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            id="analyze-readonly"
            data-testid="analyze-readonly"
            onClick={() => void analyze()}
            disabled={running}
          >
            {running ? "Analyzing" : "Analyze read-only"}
          </Button>
          <Button
            id="run-goldens"
            data-testid="run-goldens"
            variant="outline"
            onClick={() => void runGoldens()}
            disabled={running}
          >
            Run golden tests
          </Button>
        </div>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {map ? (
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <Kpi label="Capabilities" value={`${map.capabilities.length}`} />
          <Kpi label="Commands" value={`${map.commands.length}`} />
          <Kpi label="Host" value={map.host.mode} hint="observed only" />
          <Kpi label="Mutations" value="0" hint="read-only" />
        </div>
      ) : (
        <Card>
          <CardContent className="py-8">
            <p className="text-sm text-muted-foreground">
              No IR yet. Analyze a donor. The analyzer never writes into the target
              tree — it only reads the snapshot and emits capability-map.json.
            </p>
          </CardContent>
        </Card>
      )}

      {receipt ? (
        <pre
          id="autopilot-receipt"
          data-testid="autopilot-receipt"
          className="overflow-x-auto rounded-xl bg-secondary p-4 font-mono text-xs leading-relaxed text-ok"
        >
{`PLATFORMULA.ONE AUTOPILOT
RUN                ${receipt.run_id}
SCAFFOLDING        PASS
TARGET DISCOVERY   PASS
READ-ONLY POLICY   PASS
REPOSITORY SCAN    PASS
CAPABILITY IR      PASS
JSON VALIDATION    PASS
TARGET MUTATIONS   ${receipt.target_mutations}
SHA256             ${receipt.baseline_sha256.slice(0, 16)}…
VERDICT            ${receipt.verdict}`}
        </pre>
      ) : null}

      {golden.length > 0 ? (
        <Card id="golden-results">
          <CardHeader className="flex flex-row items-center justify-between gap-3">
            <CardTitle>Golden fixture tests</CardTitle>
            <Badge variant={goldenPass ? "ok" : "danger"}>{goldenPass ? "PASS" : "FAIL"}</Badge>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {golden.map((g) => (
                <li key={g.name} className="flex flex-col rounded-lg bg-secondary px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-sm">{g.name}</span>
                  <span className={cn("font-mono text-xs", g.pass ? "text-ok" : "text-destructive")}>
                    {g.pass ? "PASS" : "FAIL"} · {g.detail}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      <Tabs key={map ? "with-ir" : "factory"} defaultValue={map ? "ir" : "factory"}>
        <TabsList className="flex h-auto w-full flex-wrap justify-start gap-1">
          {map ? (
            <>
              <TabsTrigger value="ir">Capability IR</TabsTrigger>
              <TabsTrigger value="compile">Adapters</TabsTrigger>
              <TabsTrigger value="host">Host</TabsTrigger>
            </>
          ) : null}
          <TabsTrigger value="factory">Factory files</TabsTrigger>
          <TabsTrigger value="gate">Locked stages</TabsTrigger>
        </TabsList>

        {map ? (
          <TabsContent value="ir">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div className="flex flex-col gap-2">
                {map.capabilities.map((cap) => (
                  <CapabilityRow
                    key={cap.id}
                    cap={cap}
                    active={selectedCap?.id === cap.id}
                    onSelect={() => selectFile(`cap:${cap.id}`)}
                  />
                ))}
              </div>
              {selectedCap ? (
                <Card>
                  <CardHeader>
                    <CardTitle>{selectedCap.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2 text-sm">
                    <p className="font-mono text-xs text-subtle">{selectedCap.id}</p>
                    <p className="text-muted-foreground">{selectedCap.notes}</p>
                    <p>
                      risk <span className="text-foreground">{selectedCap.risk}</span>
                      {" · "}
                      side effect {selectedCap.side_effect ? "yes" : "no"}
                      {" · "}
                      reversible {selectedCap.reversible ? "yes" : "no"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      evidence: {selectedCap.evidence_required.join(", ")}
                    </p>
                    <pre className="overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs text-ok">
                      {JSON.stringify(
                        {
                          id: selectedCap.id,
                          source: selectedCap.source,
                          inputs: selectedCap.inputs,
                          outputs: selectedCap.outputs,
                          classification: selectedCap.classification,
                          approval: selectedCap.approval,
                          observed: true,
                        },
                        null,
                        2,
                      )}
                    </pre>
                  </CardContent>
                </Card>
              ) : null}
            </div>
          </TabsContent>
        ) : null}

        {map ? (
          <TabsContent value="compile">
            <p className="mb-3 text-sm text-muted-foreground">
              Every adapter is compiled from Capability IR. Codex plugin, ChatGPT
              plugin, MCP, OpenAPI, and atomic skills share this graph.
            </p>
            {compiled ? (
              <FilePane files={files} order={fileList} selected={selectedFile} onSelect={selectFile} />
            ) : (
              <p className="text-sm text-muted-foreground">Compile after analyze.</p>
            )}
          </TabsContent>
        ) : null}

        {map ? (
          <TabsContent value="host">
            <Card>
              <CardHeader>
                <CardTitle>Host capability negotiation</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <p>
                  Mode <span className="font-mono">{map.host.mode}</span>. Observed capabilities
                  are available. Documented-but-unseen capabilities are UNAVAILABLE.
                </p>
                <p className="text-muted-foreground">{map.host.reason}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-secondary p-3">
                    <p className="text-xs tracking-wide text-muted-foreground uppercase">Observed</p>
                    <ul className="mt-2 flex list-disc flex-col gap-1 pl-4">
                      {map.host.observed.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-secondary p-3">
                    <p className="text-xs tracking-wide text-muted-foreground uppercase">Unavailable</p>
                    <ul className="mt-2 flex list-disc flex-col gap-1 pl-4">
                      {map.host.unavailable.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div>
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">Languages</p>
                  <p className="mt-1 font-mono text-xs">
                    {map.languages.map((l) => `${l.language} ${l.files}`).join(" · ")}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">Commands</p>
                  <ul className="mt-1 flex flex-col gap-1 font-mono text-xs">
                    {map.commands.map((c) => (
                      <li key={`${c.source}-${c.name}`}>
                        {c.name} — {c.command}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}

        <TabsContent value="factory">
          <p className="mb-3 text-sm text-muted-foreground">
            platformula-autopilot ancillary files — schemas, policies, Codex plugin,
            ChatGPT plugin, MCP, and the six atomic skills. α Builder is not enabled.
          </p>
          <FilePane files={FACTORY_FILES} order={FACTORY_TREE} selected={factoryFile} onSelect={setFactoryFile} />
        </TabsContent>

        <TabsContent value="gate">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="size-4 text-subtle" />
                Logic Lattice — locked
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
              <p>
                Neither model may merge. The gate stays closed until α Builder and
                β Verifier run on an isolated host that actually exposes them.
              </p>
              <ul className="flex list-disc flex-col gap-1 pl-4">
                <li>α Builder cannot approve itself, delete evidence, merge, or deploy.</li>
                <li>β Verifier does not inherit α's conversation — only trees, contracts, and tests.</li>
                <li>Lattice checks identity, capability, policy, evidence, then ACCEPT or REJECT.</li>
                <li>No acceptance record, no state mutation.</li>
              </ul>
              <ul className="flex flex-col gap-1 font-mono text-xs">
                {LOCKED_MODULES.map((mod) => (
                  <li key={mod} className="text-warn">
                    LOCKED {mod}
                  </li>
                ))}
              </ul>
              <pre className="overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs text-warn">
{`{
  "decision": "REJECT",
  "reason": "alpha-builder UNAVAILABLE on this host",
  "fail_closed": true
}`}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

