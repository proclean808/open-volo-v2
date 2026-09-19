import { Link, useRouterState } from "@tanstack/react-router";
import { Menu } from "lucide-react";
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
import { useLab } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Command Center" },
  { to: "/blueprint", label: "Venture Blueprint" },
  { to: "/stack", label: "Stack Compiler" },
  { to: "/execution", label: "Execution Room" },
  { to: "/evidence", label: "Evidence & Memory" },
  { to: "/capital", label: "Capital & Programs" },
  { to: "/registry", label: "Registry" },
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
      <span className="font-medium tracking-tight text-foreground">PlatFormula.ONE</span>
      <span className="hidden font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:inline">
        Founder control plane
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
  const [open, setOpen] = useState(false);

  return (
    <TooltipProvider delayDuration={200}>
      <SimulationLoop />
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border bg-background/95">
          <div className="mx-auto flex min-h-14 max-w-[1500px] items-center gap-3 px-4 py-2 sm:px-6">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon-sm" className="xl:hidden" aria-label="Open menu">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>PlatFormula.ONE</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-3">
                  <NavLinks onNavigate={() => setOpen(false)} />
                </nav>
              </SheetContent>
            </Sheet>
            <Wordmark />
            <nav className="ml-4 hidden flex-wrap items-center gap-1 xl:flex">
              <NavLinks />
            </nav>
            <div className="ml-auto">
              <span className="rounded-full border border-border px-2 py-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                Founder&apos;s Series
              </span>
            </div>
          </div>
        </header>
        <div className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>
    </TooltipProvider>
  );
}
