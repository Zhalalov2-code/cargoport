"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar({
  dict,
  locale,
}: {
  dict: Dictionary["nav"];
  locale: Locale;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`glass-nav glass-sheen flex w-full max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-500 ${
          scrolled ? "py-2.5" : "py-3.5"
        }`}
      >
        <a href={`/${locale}#top`} className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky to-azure">
            <span className="absolute inset-0 rounded-xl bg-sky/40 blur-md" />
            <svg
              viewBox="0 0 24 24"
              className="relative h-5 w-5 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2 L20 7 V17 L12 22 L4 17 V7 Z" />
              <path d="M12 22 V12 M12 12 L20 7 M12 12 L4 7" />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Cargo<span className="text-sky-soft">Port</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {dict.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3.5 py-2 text-sm text-paper/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <a
            href="#contact"
            className="glass glass-sheen hidden rounded-xl px-4 py-2 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 sm:block"
          >
            {dict.cta}
          </a>
          <button
            aria-label={dict.menuLabel}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-white md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-menu absolute top-20 left-4 right-4 z-50 flex flex-col gap-1 rounded-2xl p-3 md:hidden">
          {dict.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-sm text-paper/80 hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="glass-strong mt-1 rounded-lg px-4 py-3 text-center text-sm font-medium"
          >
            {dict.cta}
          </a>
        </div>
      )}
    </header>
  );
}
