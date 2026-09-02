import { useMemo, useState } from "react";
import { PLAYBOOKS, type AgentNode, type PhoneclawModule } from "@/lib/domain";
import { useLab } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { formatClock } from "@/lib/utils";

const MODULES: {
  key: PhoneclawModule;
  title: string;
  summary: string;
  playbookId: string;
  probes: (node: AgentNode, clock: number) => string[];
}[] = [
  {
    key: "telephony",
    title: "Telephony",
    summary: "Radio, SIM, and call-state enums. No message bodies, no audio.",
    playbookId: "pb-radio",
    probes: (node, clock) => [
      `${formatClock(clock)}  TelephonyManager.getSimState() = READY`,
      `${formatClock(clock)}  getNetworkType() = LTE  rssi=-${80 + (clock % 17)}dBm`,
      `${formatClock(clock)}  getCallState() = IDLE`,
      `${formatClock(clock)}  OpenVolo policy: ACTION_CALL blocked, ACTION_DIAL allowed`,
      `${formatClock(clock)}  node=${node.id} shizuku=${node.shizukuVersion ?? "unbound"}`,
    ],
  },
  {
    key: "notifications",
    title: "Notifications",
    summary: "Listener bind plus a lab stream of posted notifications.",
    playbookId: "pb-notify",
    probes: (node, clock) => [
      `${formatClock(clock)}  NotificationListenerService.bind() ok`,
      `${formatClock(clock)}  channels enumerated: sys, msg, media (3)`,
      `${formatClock(clock)}  posted com.android.systemui · Battery  (lab)`,
      `${formatClock(clock)}  posted ${node.codename}.agent · heartbeat`,
      `${formatClock(clock)}  buffer=2  leak=0`,
    ],
  },
  {
    key: "accessibility",
    title: "Accessibility",
    summary: "Window tree dump for automation. No keylogging.",
    playbookId: "pb-a11y",
    probes: (node, clock) => [
      `${formatClock(clock)}  AccessibilityManager.windows = 2`,
      `${formatClock(clock)}  ├ launcher  pkg=com.google.android.apps.nexuslauncher`,
      `${formatClock(clock)}  └ ${node.name} status bar`,
      `${formatClock(clock)}  nodes=42 depth=6  clickable=11`,
      `${formatClock(clock)}  dump complete`,
    ],
  },
];

export function PhoneclawLab() {
  const nodes = useLab((s) => s.nodes);
  const selectedNodeId = useLab((s) => s.selectedNodeId);
  const selectNode = useLab((s) => s.selectNode);
  const setPhoneclaw = useLab((s) => s.setPhoneclaw);
  const dispatch = useLab((s) => s.dispatch);
  const clock = useLab((s) => s.clock);
  const [output, setOutput] = useState<string[]>([]);

  const node = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];
  const shizukuBound = node?.privilege.shizuku === "bound";

  const related = useMemo(
    () => PLAYBOOKS.filter((p) => p.phoneclaw),
    [],
  );

  if (!node) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          PhoneCLAW
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">Module lab</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Programmatic control over telephony state, notification listeners, and
          accessibility — all through OpenVolo and Shizuku. Magisk is not required
          for these modules.
        </p>
      </div>

      <div className="flex max-w-md flex-col gap-1.5">
        <Label htmlFor="pc-node">Target node</Label>
        <Select value={node.id} onValueChange={selectNode}>
          <SelectTrigger id="pc-node" aria-label="Target node">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {nodes.map((n) => (
              <SelectItem key={n.id} value={n.id}>
                {n.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {MODULES.map((mod) => {
          const enabled = node.phoneclaw[mod.key];
          return (
            <Card key={mod.key}>
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div>
                  <CardTitle>{mod.title}</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">{mod.summary}</p>
                </div>
                <Switch
                  checked={enabled}
                  disabled={!shizukuBound}
                  onCheckedChange={(v) => setPhoneclaw(node.id, mod.key, v)}
                  aria-label={`Toggle ${mod.title}`}
                />
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!enabled || !shizukuBound}
                  onClick={() => {
                    dispatch(mod.playbookId, node.id);
                    setOutput(mod.probes(node, clock));
                  }}
                >
                  Probe module
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {!shizukuBound ? (
        <p className="text-sm text-warn">
          Shizuku is not bound on this node. Bind it from the node inspector before
          probing PhoneCLAW.
        </p>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle>Probe output</CardTitle>
        </CardHeader>
        <CardContent>
          {output.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Run a module probe to see the lab stub output.
            </p>
          ) : (
            <pre className="overflow-x-auto rounded-lg bg-background p-3 font-mono text-[11px] leading-relaxed text-ok">
              {output.join("\n")}
            </pre>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Related playbooks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {related.map((p) => (
            <div
              key={p.id}
              className="flex flex-col gap-2 rounded-lg bg-secondary p-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.summary}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => dispatch(p.id, node.id)}
              >
                Dispatch
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
