"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Upload, Map, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", icon: Home, label: "Home" },
  { href: "/feed", icon: MessageSquare, label: "Feed" },
  { href: "/upload", icon: Upload, label: "Upload" },
  { href: "/map", icon: Map, label: "Map" },
  { href: "/dashboard/settings", icon: User, label: "Profile" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/5 bg-noir-secondary/95 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-[64px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-[10px] transition",
                active ? "text-noir-glow" : "text-noir-beige/50"
              )}
            >
              <item.icon className={cn("h-5 w-5", active && "drop-shadow-[0_0_8px_rgba(126,231,135,0.5)]")} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
