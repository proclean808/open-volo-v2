import { POLICY_RULES } from "@/lib/domain";
import { useLab } from "@/lib/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LayerPath } from "@/components/lab/layer-path";
import { DispatchPanel } from "@/components/lab/dispatch-panel";
import { cn } from "@/lib/utils";

const STACK = [
  {
    id: "phoneclaw",
    title: "PhoneCLAW",
    body: "Telephony, notification listeners, and accessibility services. Talks only to OpenVolo.",
  },
  {
    id: "openvolo",
    title: "OpenVolo local bridge",
    body: "Classifies every task, applies policy, and journals the IPC path. Agent workers never call Shizuku or Magisk directly.",
  },
  {
    id: "split",
    title: "Execution boundary",
    body: "Shizuku for production privileged IPC. MagiskSU / Zygisk only when the playbook crosses a root or process-start boundary.",
  },
];

export function ArchitectureView() {
  const lastRoute = useLab((s) => s.lastRoute);

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          Integration vectors
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">Privilege architecture</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          OpenVolo is the secure local bridge. Shizuku is the default production path.
          Magisk and Zygisk stay reserved for lab devices that actually need them.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {STACK.map((layer, i) => (
          <div
            key={layer.id}
            className={cn(
              "rounded-xl bg-card px-4 py-4 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]",
              i === 1 && "shadow-[0_0_0_1px_rgba(197,205,212,0.28)]",
            )}
          >
            <p className="font-mono text-[10px] tracking-wide text-subtle uppercase">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2 className="mt-1 text-base font-medium">{layer.title}</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{layer.body}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Shizuku vector</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
            <p>
              Persistent privileged IPC started via ADB or root. OpenVolo uses it for
              telemetry, intent dispatch, and PhoneCLAW services without MagiskSU on
              every call.
            </p>
            <ul className="flex list-disc flex-col gap-1 pl-4">
              <li>Binder transact to system APIs (battery, packages, telephony state)</li>
              <li>Notification listener bind without a settings prompt on lab devices</li>
              <li>Accessibility window dumps for automation</li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Magisk & Zygisk vector</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
            <p>
              Lowest OS boundary. OpenVolo only promotes a task here when Shizuku
              cannot satisfy the playbook.
            </p>
            <ul className="flex list-disc flex-col gap-1 pl-4">
              <li>MagiskSU: overlay mounts, kernel logs, persistent helper daemons</li>
              <li>Zygisk: process-start observers (lab stubs, no bytecode injection)</li>
              <li>Denied on production nodes that do not carry Magisk</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Policy</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {POLICY_RULES.map((rule) => (
            <div key={rule.id} className="rounded-lg bg-secondary p-3">
              <p className="text-sm font-medium">{rule.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{rule.body}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Live path</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <LayerPath decision={lastRoute} />
          <DispatchPanel />
        </CardContent>
      </Card>
    </div>
  );
}
