"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  Upload,
  Map,
  Trees,
  Settings,
  Shield,
  Sparkles,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Feed",
    href: "/feed",
    icon: Newspaper,
  },
  {
    label: "Upload",
    href: "/upload",
    icon: Upload,
  },
  {
    label: "Map",
    href: "/map",
    icon: Map,
  },
  {
    label: "My Trees",
    href: "/dashboard/trees",
    icon: Trees,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    label: "Admin",
    href: "/admin",
    icon: Shield,
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-72 min-h-screen flex-col justify-between border-r border-white/10 bg-black/30 backdrop-blur-xl">
      <div>
        <div className="flex items-center gap-3 border-b border-white/5 px-6 py-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-500/10 shadow-[0_0_25px_rgba(34,197,94,0.25)]">
            <Sparkles className="h-5 w-5 text-green-400" />
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-wide text-white">
              Forest Noir
            </h1>

            <p className="text-xs text-white/40">
              Digital forest ecosystem
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-2 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                  active
                    ? "bg-green-500/10 text-green-400 shadow-[0_0_30px_rgba(34,197,94,0.18)]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div
                  className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    active ? "opacity-100" : ""
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-transparent" />
                </div>

                <Icon
                  className={`relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${
                    active ? "text-green-400" : ""
                  }`}
                />

                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/5 p-5">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-500/10 text-sm font-semibold text-green-400">
              AU
            </div>

            <div>
              <p className="text-sm font-medium text-white">
                Atharva
              </p>

              <p className="text-xs text-white/40">
                Forest Guardian
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
