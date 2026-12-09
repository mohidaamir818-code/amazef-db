"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { nav } from "@/config/site";
import { Logo } from "@/components/logo";
import { StartProjectLink } from "@/components/start-project-link";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="rounded-md" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-muted hover:text-text">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block">
            <div className="flex items-center gap-3"><Link href="/sign-in" className="text-sm font-medium text-muted hover:text-text">Sign in</Link><StartProjectLink /></div>
          </div>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-text md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border px-4 py-4 md:hidden">
          <ul className="space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block text-base text-text"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/sign-in" className="mt-4 block rounded-full border border-border px-4 py-2.5 text-center text-sm font-medium text-text" onClick={() => setMenuOpen(false)}>Sign in</Link>
          <StartProjectLink className="mt-4 w-full" />
        </nav>
      ) : null}
    </header>
  );
}
