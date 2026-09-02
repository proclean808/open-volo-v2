import { createFileRoute } from "@tanstack/react-router";
import { useLab } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DispatchPanel } from "@/components/lab/dispatch-panel";
import { FleetList } from "@/components/lab/fleet";
import { ActivityFeed } from "@/components/lab/activity";
import { Kpi } from "@/components/lab/primitives";
import { TelemetryChart } from "@/components/lab/telemetry-chart";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const nodes = useLab((s) => s.nodes);
  const tasks = useLab((s) => s.tasks);
  const selectedNodeId = useLab((s) => s.selectedNodeId);
  const selected = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const online = nodes.filter((n) => n.status === "online" || n.status === "busy").length;
  const shizuku = nodes.filter((n) => n.privilege.shizuku === "bound").length;
  const magisk = nodes.filter((n) => n.privilege.magiskSu).length;
  const zygisk = nodes.filter((n) => n.privilege.magisk === "zygisk-active").length;
  const denied = tasks.filter((t) => t.status === "denied").length;
  const ok = tasks.filter((t) => t.status === "ok").length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            Command center
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight">Agent fleet</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Simulated OpenVolo bridge for PhoneCLAW nodes. Dispatch playbooks and
            watch policy route them through Shizuku, MagiskSU, or Zygisk. No
            physical device is attached.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Kpi label="Reachable" value={`${online}`} hint={`${nodes.length} enrolled`} />
        <Kpi label="Shizuku" value={`${shizuku}`} hint="production path" />
        <Kpi label="MagiskSU" value={`${magisk}`} hint={`${zygisk} Zygisk`} />
        <Kpi label="Tasks" value={`${ok}`} hint={denied ? `${denied} denied` : "none denied"} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">Nodes</h2>
          <FleetList />
        </section>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>
                {selected ? `${selected.name} telemetry` : "Telemetry"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selected ? <TelemetryChart node={selected} /> : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Dispatch</CardTitle>
            </CardHeader>
            <CardContent>
              <DispatchPanel />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityFeed limit={6} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
