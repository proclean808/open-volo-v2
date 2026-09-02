import { formatClock } from "@/lib/utils";
import { useLab } from "@/lib/store";
import { LayerChip } from "@/components/lab/primitives";
import { cn } from "@/lib/utils";

export function ActivityFeed({ limit = 8 }: { limit?: number }) {
  const events = useLab((s) => s.events);

  if (events.length === 0) {
    return <p className="text-sm text-muted-foreground">No events yet.</p>;
  }

  return (
    <ol className="flex flex-col gap-2">
      {events.slice(0, limit).map((event) => (
        <li
          key={event.id}
          className="flex flex-col gap-1 rounded-lg bg-secondary px-3 py-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-subtle tabular-nums">
              {formatClock(event.at)}
            </span>
            <LayerChip layer={event.layer} />
          </div>
          <p
            className={cn(
              "text-sm",
              event.kind === "deny"
                ? "text-destructive"
                : event.kind === "warn"
                  ? "text-warn"
                  : "text-foreground",
            )}
          >
            {event.message}
          </p>
        </li>
      ))}
    </ol>
  );
}
