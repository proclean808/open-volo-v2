import * as React from "react";
import { cn } from "@/lib/utils";

type SwitchProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({ className, checked = false, onCheckedChange, disabled, ...props }, ref) => {
    return (
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        ref={ref}
        onClick={() => {
          if (disabled) return;
          onCheckedChange?.(!checked);
        }}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:cursor-not-allowed disabled:opacity-40 after:absolute after:-inset-2",
          checked ? "bg-primary" : "bg-secondary",
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            "pointer-events-none block size-5 rounded-full shadow-sm transition-transform duration-150",
            checked ? "translate-x-6 bg-primary-foreground" : "translate-x-1 bg-foreground",
          )}
        />
      </button>
    );
  },
);
Switch.displayName = "Switch";

export { Switch };
