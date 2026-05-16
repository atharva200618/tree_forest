"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Trees } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/explore", label: "Explore" },
  { href: "/community", label: "Community" },
  { href: "/about", label: "About" },
  { href: "/feed", label: "Feed" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-noir-bg/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Trees className="h-6 w-6 text-noir-glow" />
          <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold tracking-wide text-noir-beige">
            Forest Noir
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-noir-beige/70 transition-colors hover:text-noir-glow"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/auth/login"
            className="text-sm text-noir-beige/70 hover:text-noir-glow"
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full bg-noir-teal px-5 py-2 text-sm font-medium text-white transition hover:bg-noir-teal/80"
          >
            Enter Forest
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden text-noir-beige"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-noir-secondary px-6 py-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-noir-beige/80"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/dashboard"
            className="mt-2 block rounded-full bg-noir-teal px-5 py-2 text-center text-sm text-white"
          >
            Enter Forest
          </Link>
        </div>
      )}
    </motion.header>
  );
}
