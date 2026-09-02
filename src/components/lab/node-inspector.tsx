import type { ReactNode } from "react";
import { useLab } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { DispatchPanel } from "@/components/lab/dispatch-panel";
import { Kpi, LayerChip, StatusDot } from "@/components/lab/primitives";
import { TelemetryChart } from "@/components/lab/telemetry-chart";
import type { AgentNode, PhoneclawModule } from "@/lib/domain";

function PrivilegeRow({
  title,
  detail,
  action,
}: {
  title: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-secondary px-3 py-3">
      <div className="min-w-0">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{detail}</p>
      </div>
      {action}
    </div>
  );
}

export function NodeInspector({ node }: { node: AgentNode }) {
  const startShizukuPairing = useLab((s) => s.startShizukuPairing);
  const unbindShizuku = useLab((s) => s.unbindShizuku);
  const grantMagisk = useLab((s) => s.grantMagisk);
  const revokeMagisk = useLab((s) => s.revokeMagisk);
  const setZygisk = useLab((s) => s.setZygisk);
  const setPhoneclaw = useLab((s) => s.setPhoneclaw);
  const pairingNodeId = useLab((s) => s.pairingNodeId);
  const pairingCode = useLab((s) => s.pairingCode);
  const pairingLeft = useLab((s) => s.pairingLeft);

  const shizukuBound = node.privilege.shizuku === "bound";
  const magiskPresent = node.privilege.magisk !== "absent";
  const pairing = pairingNodeId === node.id;

  const modules: { key: PhoneclawModule; label: string }[] = [
    { key: "telephony", label: "Telephony" },
    { key: "notifications", label: "Notifications" },
    { key: "accessibility", label: "Accessibility" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-medium tracking-tight">{node.name}</h1>
            <StatusDot status={node.status} />
          </div>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {node.id} · {node.codename} · Android {node.android} (API {node.api}) · {node.abi}
          </p>
        </div>
        <Badge variant={node.profile === "lab" || node.profile === "dev" ? "warn" : "default"}>
          {node.profile}
        </Badge>
      </div>

      <p className="max-w-2xl text-sm text-muted-foreground">{node.notes}</p>

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Kpi label="CPU" value={`${node.telemetry.cpu}%`} />
        <Kpi
          label="Memory"
          value={`${node.telemetry.mem.toFixed(1)}`}
          hint={`of ${node.telemetry.memTotal} GB`}
        />
        <Kpi label="Battery" value={`${node.telemetry.battery}%`} />
        <Kpi label="Intents" value={`${node.telemetry.intentsPerMin}`} hint="per minute" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Live telemetry</CardTitle>
        </CardHeader>
        <CardContent>
          <TelemetryChart node={node} />
          <p className="mt-1 text-xs text-subtle">Steel = CPU · Sage = intents/min</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Privilege stack</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <PrivilegeRow
            title="OpenVolo"
            detail="Local bridge is always present on a reachable node."
            action={<LayerChip layer="openvolo" />}
          />
          <PrivilegeRow
            title="Shizuku"
            detail={
              pairing
                ? `ADB pairing ${pairingCode} · ${pairingLeft}s`
                : shizukuBound
                  ? `Bound uid ${node.shizukuUid} · ${node.shizukuVersion}`
                  : node.privilege.shizuku === "adb-pending"
                    ? "Server ADB-pending"
                    : "Unbound"
            }
            action={
              node.status === "offline" ? (
                <span className="text-xs text-subtle">offline</span>
              ) : shizukuBound ? (
                <Button variant="outline" size="sm" onClick={() => unbindShizuku(node.id)}>
                  Unbind
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => startShizukuPairing(node.id)}
                  disabled={pairing}
                >
                  {pairing ? "Pairing" : "Start via ADB"}
                </Button>
              )
            }
          />
          <PrivilegeRow
            title="MagiskSU"
            detail={
              !magiskPresent
                ? "Not installed on this device"
                : node.privilege.magiskSu
                  ? "Granted to OpenVolo"
                  : "Present, not granted"
            }
            action={
              !magiskPresent ? (
                <span className="text-xs text-subtle">absent</span>
              ) : node.privilege.magiskSu ? (
                <Button variant="outline" size="sm" onClick={() => revokeMagisk(node.id)}>
                  Revoke
                </Button>
              ) : (
                <Button size="sm" onClick={() => grantMagisk(node.id)}>
                  Grant MagiskSU
                </Button>
              )
            }
          />
          <PrivilegeRow
            title="Zygisk"
            detail={
              node.privilege.magisk === "zygisk-active"
                ? "Observer path armed. No bytecode injection in this PoC."
                : magiskPresent
                  ? "Inactive"
                  : "Requires Magisk"
            }
            action={
              magiskPresent ? (
                <Switch
                  checked={node.privilege.magisk === "zygisk-active"}
                  onCheckedChange={(v) => setZygisk(node.id, v)}
                  disabled={!node.privilege.magiskSu}
                  aria-label="Toggle Zygisk"
                />
              ) : (
                <span className="text-xs text-subtle">n/a</span>
              )
            }
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>PhoneCLAW modules</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {!shizukuBound ? (
            <p className="text-sm text-muted-foreground">
              Bind Shizuku before enabling PhoneCLAW services.
            </p>
          ) : null}
          {modules.map((mod) => (
            <div key={mod.key} className="flex items-center justify-between gap-3">
              <Label htmlFor={`pc-${mod.key}`} className="text-sm text-foreground">
                {mod.label}
              </Label>
              <Switch
                id={`pc-${mod.key}`}
                checked={node.phoneclaw[mod.key]}
                disabled={!shizukuBound}
                onCheckedChange={(v) => setPhoneclaw(node.id, mod.key, v)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Dispatch to this node</CardTitle>
        </CardHeader>
        <CardContent>
          <DispatchPanel lockedNodeId={node.id} />
        </CardContent>
      </Card>
    </div>
  );
}
