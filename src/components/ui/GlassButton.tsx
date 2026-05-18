import React from "react";
import { cn } from "@/lib/utils";

interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const GlassButton = React.forwardRef<
  HTMLButtonElement,
  GlassButtonProps
>(({ className, variant = "primary", size = "md", ...props }, ref) => {
  const variants = {
    primary:
      "bg-accent-moss:bg-accent-moss/90 text-bg-charcoal font-semibold shadow-glow:shadow-glow",
    secondary:
      "glass-card-sm:glass-card text-accent-warm:text-accent-moss-light",
    ghost: "hover:bg-white/10 text-accent-warm:text-accent-moss-light",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "rounded-lg transition-all duration-300 ease-out cursor-pointer",
        "hover:scale-105 active:scale-95",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});

GlassButton.displayName = "GlassButton";
