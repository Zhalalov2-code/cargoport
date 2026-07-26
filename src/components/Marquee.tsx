"use client";

import type { Dictionary } from "@/i18n/types";

export default function Marquee({ dict }: { dict: Dictionary["marquee"] }) {
  const partners = dict.partners;

  return (
    <section className="relative overflow-hidden py-16">
      <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-navy/40">
        {dict.caption}
      </p>
      <div className="relative">
        {/* мягкое растворение по краям в белый фон секции */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-white to-transparent" />

        <div className="marquee-track gap-4">
          {[...partners, ...partners].map((p, i) => (
            <div
              key={i}
              className="glass flex h-16 shrink-0 items-center gap-2.5 rounded-2xl px-7"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky to-azure" />
              <span className="whitespace-nowrap text-base font-medium tracking-tight text-navy/80">
                {p}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
