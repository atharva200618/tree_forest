import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "sm" | "elevated";
  children: React.ReactNode;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "glass-card",
      sm: "glass-card-sm",
      elevated: "glass-card depth-2",
    };

    return (
      <div
        ref={ref}
        className={cn(variants[variant], "rounded-lg p-4", className)}
        {...props}
      />
    );
  }
);

GlassCard.displayName = "GlassCard";
