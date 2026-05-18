import React from "react";
import { cn } from "@/lib/utils";

interface GradientTextProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  variant?: "warm" | "glow";
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  children: React.ReactNode;
}

export const GradientText = React.forwardRef<
  HTMLHeadingElement,
  GradientTextProps
>(({ className, variant = "warm", as: Component = "h1", ...props }, ref) => {
  const variants = {
    warm: "text-gradient-warm",
    glow: "text-gradient-glow",
  };

  const Comp = Component as any;

  return (
    <Comp
      ref={ref}
      className={cn(variants[variant], className)}
      {...props}
    />
  );
});

GradientText.displayName = "GradientText";
