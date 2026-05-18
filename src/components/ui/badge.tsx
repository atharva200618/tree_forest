import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-accent-glow/20 bg-bg-graphite/40 px-2.5 py-0.5 text-xs text-accent-glow",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
