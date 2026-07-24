"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import StarField from "./StarField";
import HeroVideoBg from "./HeroVideoBg";
import type { Dictionary } from "@/i18n/types";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % dict.headlines.length),
      4000
    );
    return () => clearInterval(id);
  }, [dict.headlines.length]);

  const headline = dict.headlines[index];

  return (
    <section
      id="top"
      className="relative flex min-h-screen snap-start items-center justify-center overflow-hidden pt-28 pb-16"
    >
      <HeroVideoBg />
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <StarField count={50} />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass glass-sheen mb-8 flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-sky-soft"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sky" />
          </span>
          {dict.badge}
        </motion.a>

        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {headline.lead}
              <span className="text-gradient">{headline.accent}</span>
            </motion.span>
          </AnimatePresence>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-paper/70 sm:text-lg"
        >
          {dict.paragraph}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="glass-strong glass-sheen rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            {dict.ctaPrimary}
          </a>
          <a
            href="#globe"
            className="glass glass-sheen rounded-xl px-7 py-3.5 text-sm font-medium text-paper/85 transition-transform hover:-translate-y-0.5"
          >
            {dict.ctaSecondary}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-14 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {dict.stats.map((s) => (
            <div
              key={s.label}
              className="glass overflow-hidden rounded-2xl px-3 py-4"
            >
              <div className="text-2xl font-semibold text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 break-words text-[11px] leading-tight text-paper/55 sm:text-xs">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* индикатор скролла */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-float-slow rounded-full bg-sky-soft" />
        </div>
      </div>
    </section>
  );
}
