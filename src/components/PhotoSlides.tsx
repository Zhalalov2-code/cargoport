"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

// Картинки/тинты не зависят от языка — привязаны по порядку к слайдам в словаре.
const media = [
  {
    img: "/services/seecargo.png",
    tint: "from-azure/70",
  },
  {
    img: "/services/aircargo.jpg",
    tint: "from-azure/60",
  },
  {
    img: "/services/lkw-new2.jpeg",
    tint: "from-navy/70",
  },
];

export default function PhotoSlides({ dict }: { dict: Dictionary["slides"] }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const slides = dict.items;

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length]
  );

  const reset = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => go(1), 5000);
  }, [go]);

  useEffect(() => {
    reset();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [reset]);

  const active = slides[index];
  const activeMedia = media[index];

  return (
    <section id="slides" className="relative mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-azure">
          {dict.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.title}
          <span className="text-gradient-ink">{dict.titleAccent}</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div
          className="group glass relative mt-14 overflow-hidden rounded-[2rem] p-2"
          onMouseEnter={() => timer.current && clearInterval(timer.current)}
          onMouseLeave={reset}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.6rem] sm:aspect-[16/8]">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {/* базовый космический фон-подложка (виден, если фото не загрузилось) */}
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-deep to-void" />
                {!failed[index] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={activeMedia.img}
                    alt={active.title}
                    className={`absolute inset-0 h-full w-full object-cover ${
                      index % 2 === 0 ? "kenburns-a" : "kenburns-b"
                    }`}
                    onError={() =>
                      setFailed((f) => ({ ...f, [index]: true }))
                    }
                  />
                )}
                {/* синий градиентный тинт для единого космического настроения */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${activeMedia.tint} via-deep/30 to-transparent`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* подпись liquid glass */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="glass-strong max-w-lg rounded-2xl p-4 sm:p-5"
                >
                  <span className="inline-block rounded-full bg-azure/10 px-3 py-1 text-xs font-medium text-azure">
                    {active.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-navy sm:mt-3 sm:text-2xl">
                    {active.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-sm text-navy/75 sm:mt-2 sm:line-clamp-none">
                    {active.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2 self-end">
                <button
                  aria-label={dict.prevLabel}
                  onClick={() => go(-1)}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-navy transition-transform hover:-translate-y-0.5 sm:h-11 sm:w-11"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button
                  aria-label={dict.nextLabel}
                  onClick={() => go(1)}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-navy transition-transform hover:-translate-y-0.5 sm:h-11 sm:w-11"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          </div>

          {/* индикаторы-полоски */}
          <div className="flex justify-center gap-2 py-4">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={dict.slideLabel.replace("{n}", String(i + 1))}
                onClick={() => setIndex(i)}
                className="relative h-1.5 overflow-hidden rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 40 : 16,
                  background:
                    i === index ? "transparent" : "rgba(10,20,53,0.18)",
                }}
              >
                {i === index && (
                  <motion.span
                    key={index}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 5, ease: "linear" }}
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-azure to-sky"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
