import { Link } from "@tanstack/react-router";
import { useLab } from "@/lib/store";
import { cn } from "@/lib/utils";
import { MiniBars, StatusDot } from "@/components/lab/primitives";
import type { AgentNode } from "@/lib/domain";

function privilegeTag(node: AgentNode): string {
  if (node.privilege.magisk === "zygisk-active") return "Zygisk";
  if (node.privilege.magiskSu) return "MagiskSU";
  if (node.privilege.shizuku === "bound") return "Shizuku";
  if (node.privilege.shizuku === "adb-pending") return "ADB pending";
  if (node.privilege.magisk === "present") return "Magisk idle";
  return "Unprivileged";
}

export function FleetList() {
  const nodes = useLab((s) => s.nodes);
  const selected = useLab((s) => s.selectedNodeId);
  const selectNode = useLab((s) => s.selectNode);

  return (
    <ul className="flex flex-col gap-2">
      {nodes.map((node) => {
        const active = node.id === selected;
        return (
          <li key={node.id}>
            <Link
              to="/nodes/$nodeId"
              params={{ nodeId: node.id }}
              onClick={() => selectNode(node.id)}
              className={cn(
                "block rounded-xl p-3 no-underline transition-[box-shadow,background-color] duration-150",
                active
                  ? "bg-secondary shadow-[0_0_0_1px_rgba(197,205,212,0.28)]"
                  : "bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14)]",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{node.name}</p>
                  <p className="font-mono text-[11px] text-subtle">{node.id}</p>
                </div>
                <StatusDot status={node.status} />
              </div>
              <div className="mt-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] tracking-wide text-muted-foreground uppercase">
                    {privilegeTag(node)}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-subtle tabular-nums">
                    cpu {node.telemetry.cpu}% · bat {node.telemetry.battery}%
                  </p>
                </div>
                <MiniBars values={node.telemetry.cpuHistory} />
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
