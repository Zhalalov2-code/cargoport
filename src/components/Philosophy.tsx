"use client";

import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

const ICONS = [
  // молния — скорость
  "M13 2 3 14h7l-1 8 11-14h-7l1-6Z",
  // щит — надёжность
  "M12 2 4 5v6c0 5 3.4 8.5 8 9 4.6-.5 8-4 8-9V5l-8-3Z",
  // глобус — весь мир
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 4 5.7 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.7-4-9s1.5-6.5 4-9Z",
];

export default function Philosophy({ dict }: { dict: Dictionary["philosophy"] }) {
  return (
    <section id="philosophy" className="relative mx-auto max-w-6xl snap-start px-6 py-28">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-azure">
          {dict.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.title}
          <span className="text-gradient-ink">{dict.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-navy/60">
          {dict.paragraph}
        </p>
      </Reveal>

      <div className="mt-16 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:justify-center md:gap-3">
        {dict.pillars.map((p, i) => (
          <div key={p.title} className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            <Reveal delay={i * 0.08} className="md:w-72">
              <article className="glass glass-sheen flex h-full flex-col items-center gap-4 rounded-3xl p-8 text-center">
                <div className="glass-strong flex h-14 w-14 items-center justify-center rounded-2xl text-gray-600">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={ICONS[i]} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold tracking-wide text-navy">{p.title}</h3>
                <p className="text-sm leading-relaxed text-navy/60">{p.desc}</p>
              </article>
            </Reveal>

            {i < dict.pillars.length - 1 && (
              <div className="flex items-center justify-center py-1 text-navy/25 md:py-0">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 rotate-90 md:rotate-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h13m0 0l-5-5m5 5l-5 5" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
