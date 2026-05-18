import Link from "next/link";
import { Trees } from "lucide-react";

const platformLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/upload", label: "Upload Story" },
  { href: "/dashboard/trees", label: "Tree Tracking" },
  { href: "/feed", label: "Community Feed" },
  { href: "/admin", label: "Admin" },
];

const exploreLinks = [
  { href: "/explore", label: "Explore" },
  { href: "/map", label: "Forest Map" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-bg-midnight/50 px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <Trees className="h-6 w-6 text-accent-glow" />
              <span className="font-[family-name:var(--font-cormorant)] text-xl text-accent-warm">
                Forest Noir
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-accent-warm/50">
              A living digital ecosystem. Dark cinematic. Community-driven.
              Every tree, every story — part of something alive.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-accent-moss">
              Platform
            </p>
            <ul className="mt-4 space-y-2">
              {platformLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-accent-warm/60 transition:text-accent-glow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-accent-moss">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-accent-warm/60 transition:text-accent-glow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-accent-warm/40">
            © {new Date().getFullYear()} Forest Noir. Grow forests. Share
            stories. Change landscapes.
          </p>
          <p className="text-xs text-accent-warm/30">
            Next.js · Supabase · MapLibre · Cloudinary
          </p>
        </div>
      </div>
    </footer>
  );
}
