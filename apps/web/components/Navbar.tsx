"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Career Twin", href: "/career-twin" },
  { label: "Learning Paths", href: "/learning" },
  { label: "Pricing", href: "/pricing" },
  { label: "Profile", href: "/profile" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0a0f1e]/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Global Tech Launchpad" width={36} height={36} />
          <span className="font-display text-lg font-bold tracking-tight">
            Global Tech Launchpad
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-slate-300 hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:border-slate-500"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-[#0078D4] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0063ad]"
          >
            Register
          </Link>
        </div>

        <button
          className="rounded-lg border border-slate-700 px-3 py-2 text-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-800 px-4 py-3 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block py-2 text-sm text-slate-300"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/login" className="block py-2 text-sm text-slate-300">
            Login
          </Link>
          <Link
            href="/register"
            className="mt-2 block rounded-lg bg-[#0078D4] px-4 py-2 text-center text-sm font-semibold text-white"
          >
            Register
          </Link>
        </div>
      )}
    </header>
  );
}
