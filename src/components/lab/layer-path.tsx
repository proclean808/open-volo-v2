import { cn } from "@/lib/utils";
import type { PrivilegeLayer, RoutingDecision } from "@/lib/domain";
import { layerLabel } from "@/lib/domain";

const LAYERS: { id: PrivilegeLayer; caption: string }[] = [
  { id: "openvolo", caption: "Local bridge" },
  { id: "shizuku", caption: "Privileged IPC" },
  { id: "magisk", caption: "Root boundary" },
  { id: "zygisk", caption: "Process observer" },
];

export function LayerPath({ decision }: { decision: RoutingDecision | null }) {
  const active = new Set(decision?.path ?? ["openvolo"]);
  const denied = decision && !decision.allowed;

  return (
    <div className="grid gap-2 sm:grid-cols-4">
      {LAYERS.map((layer, index) => {
        const on = active.has(layer.id);
        const isTerminus = decision?.layer === layer.id;
        return (
          <div
            key={layer.id}
            className={cn(
              "relative rounded-lg px-3 py-3 transition-colors duration-200",
              on
                ? denied && isTerminus
                  ? "bg-destructive/10 shadow-[0_0_0_1px_rgba(196,136,132,0.35)]"
                  : "bg-secondary shadow-[0_0_0_1px_rgba(197,205,212,0.22)]"
                : "bg-card shadow-[0_0_0_1px_rgba(255,255,255,0.06)]",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                {String(index).padStart(2, "0")}
              </span>
              {isTerminus ? (
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-wide uppercase",
                    denied ? "text-destructive" : "text-ok",
                  )}
                >
                  {denied ? "deny" : "exec"}
                </span>
              ) : null}
            </div>
            <p className={cn("mt-2 text-sm font-medium", on ? "text-foreground" : "text-subtle")}>
              {layerLabel(layer.id)}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{layer.caption}</p>
          </div>
        );
      })}
    </div>
  );
}
