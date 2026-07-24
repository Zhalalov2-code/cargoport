"use client";

import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

const Icon = ({ path }: { path: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={path} />
  </svg>
);

// Иконки не зависят от языка — привязаны по порядку к полям в словаре
// (адрес, телефон, e-mail, часы работы).
const detailIcons = [
  "M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  "M4 5c0-1 1-2 2-2h2l2 5-2 2c1 3 3 5 6 6l2-2 5 2v2c0 1-1 2-2 2-9 0-15-6-15-15Z",
  "M3 6h18v12H3zM3 6l9 7 9-7",
  "M12 7v5l3 3M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
];

const messengerIcons = [
  "M20.5 3.5A10 10 0 0 0 3.9 16.5L2 22l5.7-1.8A10 10 0 1 0 20.5 3.5ZM8 8.5c.3-1 1-1.2 1.4-1.2h.6c.3 0 .6.1.8.6l.8 1.9c.1.3 0 .6-.2.8l-.6.7c.5 1.1 1.4 2 2.5 2.5l.7-.6c.2-.2.5-.3.8-.2l1.9.8c.5.2.6.5.6.8v.6c0 .4-.2 1.1-1.2 1.4-1.2.4-2.9-.1-4.7-1.9C9.8 12.9 7.6 10.3 8 8.5Z",
  "M21 4 3 11l6 2m12-9-4 16-6-6m10-10L9 13",
];

export default function Contacts({ dict }: { dict: Dictionary["contacts"] }) {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl snap-start px-6 py-28">
      <Reveal>
        <p className="text-center text-sm font-medium uppercase tracking-[0.25em] text-sky">
          {dict.eyebrow}
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          {dict.title}
          <span className="text-gradient">{dict.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-paper/60">
          {dict.paragraph}
        </p>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal delay={0.05}>
          <div className="glass glass-sheen flex h-full flex-col rounded-3xl p-7 sm:p-8">
            <ul className="space-y-5">
              {dict.details.map((d, i) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-sky-soft">
                    <Icon path={detailIcons[i]} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-paper/45">
                      {d.label}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-white/90">
                      {d.value}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="hairline my-6" />

            <div>
              <div className="text-xs uppercase tracking-wide text-paper/45">
                {dict.messengersLabel}
              </div>
              <div className="mt-3 flex gap-3">
                {dict.messengers.map((m, i) => (
                  <a
                    key={m.label}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-paper/80 transition-transform hover:-translate-y-0.5 hover:text-white"
                  >
                    <Icon path={messengerIcons[i]} />
                    {m.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            className="glass glass-sheen flex h-full flex-col gap-4 rounded-3xl p-7 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder={dict.form.name}
                className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-paper/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
              />
              <input
                type="email"
                required
                placeholder={dict.form.email}
                className="glass rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-paper/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
              />
            </div>
            <textarea
              required
              rows={5}
              placeholder={dict.form.message}
              className="glass flex-1 resize-none rounded-xl px-5 py-3.5 text-sm text-white placeholder:text-paper/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
            />
            <button
              type="submit"
              className="glass-strong glass-sheen self-start rounded-xl px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              {dict.form.submit}
            </button>
            <p className="text-xs text-paper/40">{dict.form.disclaimer}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
