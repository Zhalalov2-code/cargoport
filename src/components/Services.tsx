"use client";

import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

const Icon = ({ path }: { path: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12l5 5L20 6" />
  </svg>
);

// Картинки и иконки не зависят от языка — привязаны к тем же трём услугам
// по порядку, что и в словаре (море / авиа / забор груза).
const media = [
  {
    icon: "M2 20s2-2 5-2 4 2 7 2 4-2 5-2 3 2 3 2M4 18l1.5-7h13L20 18M6 11V7h12v4",
    img: "/services/ship.jpg",
  },
  {
    icon: "M10 2 L14 2 L15 10 L22 13 V15 L14 14 L13 20 L16 22 L12 21 L8 22 L11 20 L10 14 L2 15 V13 L9 10 Z",
    img: "/services/airport.jpg",
  },
  {
    icon: "M1 12h13V5H1zM14 8h4l3 4v4h-7zM5.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3",
    img: "/services/lkw.png",
  },
];

export default function Services({ dict }: { dict: Dictionary["services"] }) {
  return (
    <section id="services" className="relative mx-auto max-w-6xl snap-start px-6 py-28">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-sky">
          {dict.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.title}
          <span className="text-gradient">{dict.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-paper/60">
          {dict.subtitle}
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        {dict.items.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <article className="glass glass-sheen group relative flex h-full flex-col overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1.5">
              {/* фото-шапка */}
              <div className="relative h-52 w-full shrink-0 overflow-hidden bg-gradient-to-br from-navy to-deep">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media[i].img}
                  alt={s.title}
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                {/* синий тинт + затемнение снизу, чтобы фото слилось с карточкой */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-azure/25 via-transparent to-sky/10" />
                {/* тег в углу */}
                <span className="glass absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-sky-soft">
                  {s.tag}
                </span>
                {/* иконка-бейдж поверх фото */}
                <div className="glass-strong absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-2xl text-sky-soft">
                  <Icon path={media[i].icon} />
                </div>
              </div>

              {/* контент */}
              <div className="relative flex flex-1 flex-col p-6 pt-5">
                <div
                  className="pointer-events-none absolute -right-16 -top-10 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(56,189,248,0.35), transparent 70%)",
                  }}
                />
                <h3 className="text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/60">
                  {s.desc}
                </p>

                <div className="hairline my-5" />

                <ul className="mt-auto space-y-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="glass mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-sky-soft">
                        <Check />
                      </span>
                      <span className="text-sm text-paper/75">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
