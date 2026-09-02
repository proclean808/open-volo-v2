import { useMemo, useState } from "react";
import { playbookById, type PrivilegeLayer, type TaskStatus } from "@/lib/domain";
import { useLab } from "@/lib/store";
import { formatClock } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayerChip } from "@/components/lab/primitives";
import { ActivityFeed } from "@/components/lab/activity";
import { cn } from "@/lib/utils";

const STATUS_VARIANT: Record<TaskStatus, "default" | "ok" | "warn" | "danger"> = {
  queued: "default",
  routing: "warn",
  executing: "warn",
  ok: "ok",
  denied: "danger",
  failed: "danger",
};

export function JournalView() {
  const tasks = useLab((s) => s.tasks);
  const nodes = useLab((s) => s.nodes);
  const [layer, setLayer] = useState<"all" | PrivilegeLayer>("all");
  const [status, setStatus] = useState<"all" | TaskStatus>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      tasks.filter((t) => {
        if (layer !== "all" && t.layer !== layer) return false;
        if (status !== "all" && t.status !== status) return false;
        return true;
      }),
    [tasks, layer, status],
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          Execution journal
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">IPC traces</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Every dispatch is classified by OpenVolo, then executed or denied at the
          correct layer. Open a task to inspect the binder path.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label>Layer</Label>
          <Select value={layer} onValueChange={(v) => setLayer(v as typeof layer)}>
            <SelectTrigger aria-label="Filter layer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All layers</SelectItem>
              <SelectItem value="openvolo">OpenVolo</SelectItem>
              <SelectItem value="shizuku">Shizuku</SelectItem>
              <SelectItem value="magisk">MagiskSU</SelectItem>
              <SelectItem value="zygisk">Zygisk</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label>Status</Label>
          <Select value={status} onValueChange={(v) => setStatus(v as typeof status)}>
            <SelectTrigger aria-label="Filter status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="ok">ok</SelectItem>
              <SelectItem value="denied">denied</SelectItem>
              <SelectItem value="executing">executing</SelectItem>
              <SelectItem value="queued">queued</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No tasks yet. Dispatch a playbook from Command.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {filtered.map((task) => {
                  const playbook = playbookById(task.playbookId);
                  const node = nodes.find((n) => n.id === task.nodeId);
                  const open = openId === task.id;
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? null : task.id)}
                        className={cn(
                          "w-full rounded-lg bg-secondary px-3 py-3 text-left transition-colors duration-150",
                          open && "shadow-[0_0_0_1px_rgba(197,205,212,0.28)]",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-subtle">{task.id}</span>
                          <div className="flex items-center gap-2">
                            <LayerChip layer={task.layer} />
                            <Badge variant={STATUS_VARIANT[task.status]}>{task.status}</Badge>
                          </div>
                        </div>
                        <p className="mt-1 text-sm">{playbook?.name ?? task.playbookId}</p>
                        <p className="text-xs text-muted-foreground">
                          {node?.name ?? task.nodeId} · {formatClock(task.createdAt)}
                        </p>
                      </button>
                      {open ? (
                        <ol className="mt-1 flex flex-col gap-1 rounded-lg bg-background p-3 font-mono text-[11px] text-ok">
                          {task.trace.map((step, i) => (
                            <li key={`${task.id}-${i}`}>
                              {formatClock(step.at)}  [{step.layer}]  {step.message}
                            </li>
                          ))}
                          {task.result ? (
                            <li className="text-foreground">result  {task.result}</li>
                          ) : null}
                          {task.denyReason ? (
                            <li className="text-destructive">deny  {task.denyReason}</li>
                          ) : null}
                        </ol>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Event stream</CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityFeed limit={16} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
