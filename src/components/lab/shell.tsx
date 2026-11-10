import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { TooltipProvider } from "@/components/ui/tooltip";
import { formatClock } from "@/lib/utils";
import { useLab } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Command" },
  { to: "/architecture", label: "Architecture" },
  { to: "/phoneclaw", label: "PhoneCLAW" },
  { to: "/autopilot", label: "Autopilot" },
  { to: "/foundry", label: "Foundry" },
  { to: "/lava-flow", label: "Lava Flow" },
  { to: "/logs", label: "Journal" },
] as const;

export function SimulationLoop() {
  const tick = useLab((s) => s.tick);
  useEffect(() => {
    const id = window.setInterval(() => tick(), 1000);
    return () => window.clearInterval(id);
  }, [tick]);
  return null;
}

function Wordmark() {
  return (
    <Link to="/" className="flex items-baseline gap-2 no-underline">
      <span className="font-medium tracking-tight text-foreground">OpenVolo</span>
      <span className="hidden font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:inline">
        PhoneCLAW
      </span>
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      {NAV.map((item) => {
        const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              "rounded-md px-3 py-2 text-sm transition-colors duration-150",
              active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const clock = useLab((s) => s.clock);
  const resetLab = useLab((s) => s.resetLab);
  const [open, setOpen] = useState(false);

  return (
    <TooltipProvider delayDuration={200}>
      <SimulationLoop />
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border bg-background/95">
          <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-3 px-4 sm:px-6">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon-sm" className="lg:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>OpenVolo</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-3">
                  <NavLinks onNavigate={() => setOpen(false)} />
                </nav>
              </SheetContent>
            </Sheet>
            <Wordmark />
            <nav className="ml-4 hidden items-center gap-1 lg:flex">
              <NavLinks />
            </nav>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden font-mono text-[11px] text-subtle tabular-nums sm:inline">
                {formatClock(clock)}
              </span>
              <span className="rounded-full border border-border px-2 py-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                Lab PoC
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Reset lab"
                onClick={resetLab}
              >
                <RotateCcw />
              </Button>
            </div>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>
    </TooltipProvider>
  );
}
