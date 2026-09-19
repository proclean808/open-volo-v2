import { useMemo, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Kpi } from "@/components/lab/primitives";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import {
  blueprintDefaults,
  capitalPrograms,
  evidenceRecords,
  primitives,
  ventureSnapshot,
  workstreams,
} from "@/lib/venture/model";

function SecureView({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  if (isPending) {
    return <p className="text-sm text-muted-foreground">Resolving founder session…</p>;
  }
  if (!user) return <RedirectToSignIn />;
  return <>{children}</>;
}

function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">{title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const variant =
    status === "active" || status === "captured" || status === "attributed" || status === "package-ready"
      ? "ok"
      : status === "blocked"
        ? "danger"
        : status === "queued" || status === "decision"
          ? "warn"
          : "default";
  return <Badge variant={variant}>{status}</Badge>;
}

export function CommandCenter() {
  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Command Center"
          title="Build the company. Compile the operating system."
          description="PlatFormula.ONE turns venture goals, constraints, resources, and evidence into an adaptive execution stack. The command surface shows the critical path, resource pressure, decision gaps, and next best action."
          action={<UserButton />}
        />

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <Kpi label="Phase" value={ventureSnapshot.phase} hint="current operating state" />
          <Kpi label="Progress" value="3 / 5" hint="design-partner conversations" />
          <Kpi label="Runway impact" value={ventureSnapshot.runwayImpact} hint="recommended move" />
          <Kpi label="Open blockers" value="1" hint="fundraising gated by evidence" />
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,1fr)]">
          <Card>
            <CardHeader>
              <CardTitle>Critical path</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {[
                ["Current objective", ventureSnapshot.objective],
                ["Progress", ventureSnapshot.progress],
                ["Primary risk", ventureSnapshot.primaryRisk],
                ["Recommended move", ventureSnapshot.recommendedMove],
                ["Resource need", ventureSnapshot.resourceNeed],
                ["Evidence gap", ventureSnapshot.evidenceGap],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-secondary p-3">
                  <p className="text-xs tracking-wide text-muted-foreground uppercase">{label}</p>
                  <p className="mt-1 text-sm">{value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next route</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              <p className="text-muted-foreground">
                Compile the design-partner stack, then convert it into a governed workstream.
              </p>
              <Button asChild>
                <Link to="/stack">Open Stack Compiler</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/execution">Review Execution Room</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active workstreams</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {workstreams.map((stream) => (
                <div key={stream.id} className="grid gap-2 rounded-lg bg-secondary p-3 md:grid-cols-[6rem_1fr_8rem_8rem] md:items-center">
                  <span className="font-mono text-xs text-subtle">{stream.id}</span>
                  <div>
                    <p className="text-sm font-medium">{stream.title}</p>
                    <p className="text-xs text-muted-foreground">{stream.objective}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{stream.owner}</span>
                  <StatusBadge status={stream.status} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </SecureView>
  );
}

export function VentureBlueprint() {
  const [fields, setFields] = useState(blueprintDefaults);
  const update = (key: keyof typeof fields, value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Venture Blueprint"
          title="Constraints are compiler inputs."
          description="This operating model replaces a generic profile. The stack compiler consumes each field as a constraint when selecting tools, people, programs, agents, and workflows."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {Object.entries(fields).map(([key, value]) => (
            <label key={key} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
              <span className="text-xs tracking-wide text-muted-foreground uppercase">
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <textarea
                value={value}
                onChange={(event) => update(key as keyof typeof fields, event.target.value)}
                className="min-h-20 resize-y rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-ring"
              />
            </label>
          ))}
        </div>
      </div>
    </SecureView>
  );
}

const GOALS = {
  discovery: {
    label: "Reach five qualified design-partner calls in 21 days",
    monthly: "Low incremental spend",
    founder: "6–8 hours/week",
    confidence: "High",
    dependency: "Defined ICP",
    picks: ["research.customer-intel", "workflow.icp-interview", "tool.crm-enrichment", "specialist.enterprise-sales"],
  },
  mvp: {
    label: "Ship a founder-validated MVP",
    monthly: "Usage-based tooling",
    founder: "10–14 hours/week",
    confidence: "Medium",
    dependency: "Validated problem statement",
    picks: ["workflow.icp-interview", "research.customer-intel", "evidence.threadlocker", "evidence.piecepipe"],
  },
  diligence: {
    label: "Prepare an investor-ready evidence package",
    monthly: "Low incremental spend",
    founder: "4–6 hours/week",
    confidence: "Medium",
    dependency: "Complete venture evidence",
    picks: ["evidence.threadlocker", "evidence.piecepipe", "research.customer-intel", "program.accelerator-match"],
  },
} as const;

export function StackCompiler() {
  const [goal, setGoal] = useState<keyof typeof GOALS>("discovery");
  const config = GOALS[goal];
  const selected = useMemo(
    () => config.picks.map((id) => primitives.find((primitive) => primitive.id === id)).filter(Boolean),
    [config],
  );

  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Stack Compiler"
          title="Compile a venture operating configuration."
          description="Recommendations expose selection logic, burden, eligibility, evidence, fallback conditions, and approval requirements instead of presenting a static tool directory."
        />

        <Card>
          <CardContent className="flex flex-wrap gap-2 py-4">
            {Object.entries(GOALS).map(([id, item]) => (
              <Button
                key={id}
                variant={goal === id ? "default" : "outline"}
                onClick={() => setGoal(id as keyof typeof GOALS)}
              >
                {item.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <Kpi label="Operating cost" value={config.monthly} />
          <Kpi label="Founder load" value={config.founder} />
          <Kpi label="Confidence" value={config.confidence} />
          <Kpi label="Dependency" value={config.dependency} />
        </div>

        <div className="grid gap-3">
          {selected.map((primitive) =>
            primitive ? (
              <Card key={primitive.id}>
                <CardContent className="grid gap-4 py-4 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge>{primitive.category}</Badge>
                      <span className="font-mono text-xs text-subtle">{primitive.id}</span>
                    </div>
                    <h2 className="mt-2 text-lg font-medium">{primitive.capability}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{primitive.provider}</p>
                    <p className="mt-3 text-sm">
                      Selected because it directly supports <span className="font-medium">{config.label}</span>.
                    </p>
                  </div>
                  <div className="grid gap-2 text-sm">
                    <p><span className="text-muted-foreground">Cost:</span> {primitive.cost}</p>
                    <p><span className="text-muted-foreground">Eligibility:</span> {primitive.eligibility}</p>
                    <p><span className="text-muted-foreground">Evidence:</span> {primitive.evidence}</p>
                    <p><span className="text-muted-foreground">Constraints:</span> {primitive.constraints.join("; ")}</p>
                  </div>
                </CardContent>
              </Card>
            ) : null,
          )}
        </div>
      </div>
    </SecureView>
  );
}

export function ExecutionRoom() {
  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Execution Room"
          title="Convert recommendations into governed workstreams."
          description="Responsibility is explicit across founder, specialist, software, and agent execution. Consequential actions remain approval-bound."
        />
        <div className="grid gap-3">
          {workstreams.map((stream) => (
            <Card key={stream.id}>
              <CardContent className="grid gap-3 py-4 md:grid-cols-[7rem_1fr_8rem_8rem_9rem] md:items-center">
                <span className="font-mono text-xs text-subtle">{stream.id}</span>
                <div>
                  <p className="font-medium">{stream.title}</p>
                  <p className="text-sm text-muted-foreground">{stream.objective}</p>
                </div>
                <span className="text-sm">{stream.owner}</span>
                <StatusBadge status={stream.status} />
                <Badge variant={stream.approval === "required" ? "warn" : "default"}>
                  approval {stream.approval}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SecureView>
  );
}

export function EvidenceMemory() {
  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Evidence & Memory"
          title="Evidence is attached to operating decisions."
          description="AI conversations, research, interviews, artifacts, citations, and decision provenance are supporting primitives. The module exists to make recommendations and workstreams traceable."
        />

        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <Kpi label="Threads" value="1" hint="normalized decision context" />
          <Kpi label="Sources" value="1" hint="attributed research set" />
          <Kpi label="Decisions" value="1" hint="linked rationale" />
          <Kpi label="Packages" value="1" hint="diligence target" />
        </div>

        <Card>
          <CardHeader><CardTitle>Evidence graph</CardTitle></CardHeader>
          <CardContent className="grid gap-2">
            {evidenceRecords.map((record) => (
              <div key={record.id} className="grid gap-2 rounded-lg bg-secondary p-3 md:grid-cols-[6rem_8rem_1fr_10rem_10rem] md:items-center">
                <span className="font-mono text-xs text-subtle">{record.id}</span>
                <span className="text-xs text-muted-foreground">{record.type}</span>
                <div>
                  <p className="text-sm font-medium">{record.title}</p>
                  <p className="text-xs text-muted-foreground">{record.provenance}</p>
                </div>
                <span className="font-mono text-xs">{record.linkedTo}</span>
                <StatusBadge status={record.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Persistence primitives</CardTitle></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {[
              ["AI export ingestion", "Import conversations, prior decisions, research, files, artifacts, URLs, citations, and web sources."],
              ["ThreadLocker", "Preserve canonical work-thread and decision history without collapsing model sessions into canonical state."],
              ["PiecePipe", "Package verified venture snapshots, execution packets, and diligence bundles with fail-closed integrity checks."],
              ["Source harvesting", "Retain every discovery edge while deduplicating identical content and preserving provenance."],
            ].map(([name, description]) => (
              <div key={name} className="rounded-lg bg-secondary p-3">
                <p className="text-sm font-medium">{name}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </SecureView>
  );
}

export function PrimitiveRegistry() {
  const [filter, setFilter] = useState<"all" | (typeof primitives)[number]["category"]>("all");
  const visible = filter === "all" ? primitives : primitives.filter((primitive) => primitive.category === filter);

  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Primitive Registry"
          title="Normalized capability inventory."
          description="Capabilities are scored and selected using provider, cost, eligibility, constraints, reliability, integrations, and evidence. Registry data feeds the Stack Compiler."
        />
        <div className="flex flex-wrap gap-2">
          {["all", "agent", "tool", "workflow", "specialist", "program", "evidence"].map((value) => (
            <Button
              key={value}
              variant={filter === value ? "default" : "outline"}
              onClick={() => setFilter(value as typeof filter)}
            >
              {value}
            </Button>
          ))}
        </div>
        <div className="grid gap-3">
          {visible.map((primitive) => (
            <Card key={primitive.id}>
              <CardContent className="grid gap-3 py-4 lg:grid-cols-[minmax(0,1fr)_8rem_10rem_10rem] lg:items-center">
                <div>
                  <p className="font-mono text-xs text-subtle">{primitive.id}</p>
                  <p className="mt-1 font-medium">{primitive.capability}</p>
                  <p className="text-sm text-muted-foreground">{primitive.provider}</p>
                </div>
                <Badge>{primitive.category}</Badge>
                <span className="text-xs text-muted-foreground">{primitive.cost}</span>
                <Badge variant={primitive.reliability === "verified" ? "ok" : primitive.reliability === "observed" ? "warn" : "default"}>
                  {primitive.reliability}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SecureView>
  );
}

export function CapitalPrograms() {
  return (
    <SecureView>
      <div className="flex flex-col gap-6">
        <PageHeader
          eyebrow="Capital & Programs"
          title="Route only what advances the current milestone."
          description="Credits, accelerators, investors, partners, and venture services are treated as constrained primitives rather than generic directory listings."
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {capitalPrograms.map((item) => (
            <Card key={item.name}>
              <CardHeader>
                <CardTitle>{item.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm">
                <p><span className="text-muted-foreground">Fit:</span> {item.fit}</p>
                <p>{item.reason}</p>
                <p className="text-xs text-muted-foreground">Gate: {item.gate}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SecureView>
  );
}
