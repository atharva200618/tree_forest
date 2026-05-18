import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-white/10 bg-bg-charcoal/80 px-4 py-2 text-sm text-accent-warm placeholder:text-accent-warm/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow/30",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };
