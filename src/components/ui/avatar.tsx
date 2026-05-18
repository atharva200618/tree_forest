import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string | null;
  fallback: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: 32, md: 40, lg: 64 };

export function Avatar({ src, fallback, size = "md", className }: AvatarProps) {
  const px = sizes[size];
  const letter = fallback.charAt(0).toUpperCase();

  if (src) {
    return (
      <Image
        src={src}
        alt={fallback}
        width={px}
        height={px}
        className={cn("rounded-full object-cover", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-accent-moss/30 font-semibold text-accent-glow",
        size === "sm" && "h-8 w-8 text-xs",
        size === "md" && "h-10 w-10 text-sm",
        size === "lg" && "h-16 w-16 text-2xl",
        className
      )}
    >
      {letter}
    </div>
  );
}
