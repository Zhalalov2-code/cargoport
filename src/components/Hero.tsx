"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import HeroVideoBg from "./HeroVideoBg";
import type { Locale } from "@/i18n/config";

// Приветствие на разных языках — вместо названия бренда везде вставляется
// лого (позиция логотипа в предложении отличается от языка к языку)
const GREETINGS = [
  { before: "Sveiki atvykę į ", after: "" },
  { before: "Добро пожаловать на ", after: "" },
  { before: "Welcome to ", after: "" },
  { before: "Bienvenue chez ", after: "" },
  { before: "Bienvenido a ", after: "" },
  { before: "Benvenuti a ", after: "" },
  { before: "欢迎来到 ", after: "" },
  { before: "", after: "'a hoş geldiniz" },
];

const BUTTONS: Record<Locale, { primary: string; secondary: string }> = {
  lt: { primary: "Susisiekite su mumis", secondary: "Peržiūrėti paslaugas" },
  en: { primary: "Get in touch", secondary: "View services" },
  ru: { primary: "Связаться с нами", secondary: "Посмотреть услуги" },
  de: { primary: "Kontakt aufnehmen", secondary: "Leistungen ansehen" },
};

const AI_DISCLAIMERS: Record<Locale, string> = {
  lt: "Simbolinis vaizdavimas · Sugeneruota DI",
  en: "Symbolic representation · AI-generated",
  ru: "Символическая иллюстрация · Создано ИИ",
  de: "Symbolische Darstellung · KI-generiert",
};

export default function Hero({ locale }: { locale: Locale }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % GREETINGS.length),
      6000
    );
    return () => clearInterval(id);
  }, []);

  const greeting = GREETINGS[index];
  const buttons = BUTTONS[locale];

  return (
    <section
      id="top"
      className="relative flex h-screen items-center justify-center overflow-hidden pt-28 pb-16"
    >
      <HeroVideoBg />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <h1 className="flex min-h-[2.3em] items-center justify-center text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-6xl md:text-7xl">
          <AnimatePresence mode="wait">
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center justify-center gap-x-3"
            >
              {greeting.before}
              <Image
                src="/services/icon-cargoport-transparent.png"
                alt="CargoPort"
                width={165}
                height={44}
                className="inline-block h-14 w-auto align-middle sm:h-20 md:h-24"
              />
              {greeting.after}
            </motion.span>
          </AnimatePresence>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-20 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="glass-strong glass-sheen rounded-xl px-7 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5"
          >
            {buttons.primary}
          </a>
          <a
            href="#services"
            className="glass glass-sheen rounded-xl px-7 py-3.5 text-sm font-medium text-navy/85 transition-transform hover:-translate-y-0.5"
          >
            {buttons.secondary}
          </a>
        </motion.div>
      </div>

      {/* стрелка-подсказка "листайте вниз" */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-navy/60">
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 animate-float-slow"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v15m0 0l-6-6m6 6l6-6" />
        </svg>
      </div>

      <span className="pointer-events-none absolute bottom-2 right-2.5 z-10 inline-flex items-center rounded bg-black/55 px-1.5 py-0.5 text-[8px] font-medium tracking-tight text-white/85 backdrop-blur-md shadow-sm sm:bottom-4 sm:right-6 sm:rounded-md sm:px-2.5 sm:py-1 sm:text-xs sm:tracking-wide">
        {AI_DISCLAIMERS[locale]}
      </span>
    </section>
  );
}
