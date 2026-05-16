"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  Map,
  MessageSquare,
  Bell,
  User,
  Shield,
  Trees,
  Search,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/ui-store";
import { MobileNav } from "./MobileNav";
import { GlobalSearch } from "./GlobalSearch";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/feed", label: "Feed", icon: MessageSquare },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/map", label: "Map", icon: Map },
  { href: "/dashboard/trees", label: "My Trees", icon: Trees },
  { href: "/dashboard/notifications", label: "Alerts", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: User },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen, searchOpen, setSearchOpen } =
    useUIStore();

  return (
    <div className="flex min-h-screen bg-noir-bg">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 border-r border-white/5 bg-noir-secondary/90 backdrop-blur-xl transition-transform lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col p-6">
          <Link href="/" className="flex items-center gap-2">
            <Trees className="h-5 w-5 text-noir-glow" />
            <span className="font-[family-name:var(--font-cormorant)] text-lg text-noir-beige">
              Forest Noir
            </span>
          </Link>
          <nav className="mt-10 flex-1 space-y-1">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                    active
                      ? "bg-noir-forest/50 text-noir-glow"
                      : "text-noir-beige/60 hover:bg-white/5 hover:text-noir-beige"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/admin"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-noir-beige/40 hover:text-noir-glow"
          >
            <Shield className="h-4 w-4" />
            Admin
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <div className="flex flex-1 flex-col lg:pl-0">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/5 bg-noir-bg/80 px-4 py-3 backdrop-blur-xl lg:px-8">
          <button
            type="button"
            className="lg:hidden text-noir-beige"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-noir-secondary/50 px-4 py-2 text-sm text-noir-beige/40 lg:max-w-md"
          >
            <Search className="h-4 w-4" />
            Search users, trees, stories...
          </button>
        </header>
        <main className="flex-1 p-4 pb-24 lg:p-8 lg:pb-8">{children}</main>
        <MobileNav />
      </div>
      <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
