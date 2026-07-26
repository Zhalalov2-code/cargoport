"use client";

import Globe from "./Globe";
import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

export default function GlobeSection({ dict }: { dict: Dictionary["globe"] }) {
  return (
    <section id="globe" className="relative snap-start overflow-hidden py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 70% 40%, rgba(37,99,235,0.18), transparent 55%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-azure">
            {dict.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {dict.title}
            <span className="text-gradient-ink">{dict.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-lg text-navy/65">{dict.paragraph}</p>

          <ul className="mt-8 space-y-3">
            {dict.points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="glass mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-600">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5L20 6" />
                  </svg>
                </span>
                <span className="text-sm text-navy/80">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-3">
            {dict.stats.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-5 py-4">
                <div className="text-2xl font-semibold text-navy">{s.value}</div>
                <div className="text-xs text-navy/55">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-0 -z-10 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(56,189,248,0.25), transparent 65%)",
              }}
            />
            <Globe />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
