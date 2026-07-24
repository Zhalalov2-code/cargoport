"use client";

import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

export default function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section id="process" className="relative mx-auto max-w-6xl snap-start px-6 py-28">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-sky">
          {dict.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.title}
          <span className="text-gradient">{dict.titleAccent}</span>
        </h2>
      </Reveal>

      <div className="relative mt-16">
        {/* соединяющая орбитальная линия */}
        <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-sky/50 via-azure/30 to-transparent md:left-1/2 md:block" />

        <div className="flex flex-col gap-5">
          {dict.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div
                className={`flex ${
                  i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <article className="glass glass-sheen relative w-full rounded-3xl p-7 md:w-[46%]">
                  <span className="text-5xl font-bold text-white/10">{s.n}</span>
                  <h3 className="-mt-6 text-xl font-semibold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-paper/60">
                    {s.desc}
                  </p>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
