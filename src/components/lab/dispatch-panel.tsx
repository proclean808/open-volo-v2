import { useMemo, useState } from "react";
import { PLAYBOOKS } from "@/lib/domain";
import { useLab } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayerChip } from "@/components/lab/primitives";
import { LayerPath } from "@/components/lab/layer-path";
import { routeTask, playbookById } from "@/lib/domain";

export function DispatchPanel({ lockedNodeId }: { lockedNodeId?: string }) {
  const nodes = useLab((s) => s.nodes);
  const selectedNodeId = useLab((s) => s.selectedNodeId);
  const lastRoute = useLab((s) => s.lastRoute);
  const dispatch = useLab((s) => s.dispatch);
  const selectNode = useLab((s) => s.selectNode);

  const nodeId = lockedNodeId ?? selectedNodeId;
  const [playbookId, setPlaybookId] = useState(PLAYBOOKS[0].id);

  const node = nodes.find((n) => n.id === nodeId);
  const playbook = playbookById(playbookId);
  const preview = useMemo(() => {
    if (!playbook || !node) return null;
    return routeTask(playbook, node);
  }, [playbook, node]);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {!lockedNodeId ? (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="node">Agent node</Label>
            <Select value={nodeId} onValueChange={selectNode}>
              <SelectTrigger id="node" aria-label="Agent node" className="scroll-mt-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {nodes.map((n) => (
                  <SelectItem key={n.id} value={n.id}>
                    {n.name} · {n.id}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="playbook">Playbook</Label>
          <Select value={playbookId} onValueChange={setPlaybookId}>
            <SelectTrigger id="playbook" aria-label="Playbook" className="scroll-mt-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PLAYBOOKS.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {playbook ? (
        <div className="rounded-lg bg-secondary p-3">
          <div className="flex flex-wrap items-center gap-2">
            <LayerChip layer={playbook.requiredLayer} />
            <span className="text-xs text-muted-foreground">{playbook.category}</span>
          </div>
          <p className="mt-2 text-sm text-foreground">{playbook.summary}</p>
          <p className="mt-2 text-xs text-muted-foreground">{playbook.rationale}</p>
        </div>
      ) : null}

      <LayerPath decision={lastRoute ?? preview} />

      {preview ? (
        <p className="text-xs text-muted-foreground">
          {preview.allowed ? "Will execute. " : "Will deny. "}
          {preview.reason}
        </p>
      ) : null}

      <Button
        className="w-full sm:w-auto"
        disabled={!node || !playbook}
        onClick={() => {
          if (playbook && node) dispatch(playbook.id, node.id);
        }}
      >
        Dispatch through OpenVolo
      </Button>
    </div>
  );
}
