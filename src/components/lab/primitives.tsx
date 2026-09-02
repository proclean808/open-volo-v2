import { cn } from "@/lib/utils";
import type { NodeStatus, PrivilegeLayer } from "@/lib/domain";
import { layerLabel } from "@/lib/domain";

export function StatusDot({ status }: { status: NodeStatus }) {
  const color =
    status === "online"
      ? "bg-ok"
      : status === "busy"
        ? "bg-warn"
        : status === "idle"
          ? "bg-muted-foreground"
          : "bg-subtle";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("size-1.5 rounded-full", color)} />
      <span className="text-[11px] tracking-wide text-muted-foreground uppercase">
        {status}
      </span>
    </span>
  );
}

export function LayerChip({ layer }: { layer: PrivilegeLayer }) {
  const tone =
    layer === "shizuku"
      ? "text-ok border-ok/30 bg-ok/10"
      : layer === "magisk"
        ? "text-warn border-warn/30 bg-warn/10"
        : layer === "zygisk"
          ? "text-destructive border-destructive/30 bg-destructive/10"
          : "text-muted-foreground border-border bg-secondary";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase",
        tone,
      )}
    >
      {layerLabel(layer)}
    </span>
  );
}

export function Kpi({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-lg bg-secondary px-3 py-3">
      <span className="text-[11px] tracking-wide text-muted-foreground uppercase">
        {label}
      </span>
      <span className="font-mono text-lg leading-none font-medium tabular-nums">
        {value}
      </span>
      {hint ? <span className="text-[11px] text-subtle">{hint}</span> : null}
    </div>
  );
}

export function MiniBars({ values, tone = "fg" }: { values: number[]; tone?: "fg" | "ok" | "warn" }) {
  const max = Math.max(1, ...values);
  const fill =
    tone === "ok" ? "bg-ok" : tone === "warn" ? "bg-warn" : "bg-primary/70";
  return (
    <div className="flex h-8 items-end gap-px">
      {values.slice(-18).map((v, i) => (
        <span
          key={i}
          className={cn("w-1 min-h-px rounded-sm", fill)}
          style={{ height: `${Math.max(8, (v / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}
