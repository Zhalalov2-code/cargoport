"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import type { Dictionary } from "@/i18n/types";

type Status = "idle" | "sending" | "success" | "error";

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

export default function Contacts({ dict }: { dict: Dictionary["contacts"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    const form = e.currentTarget;
    const website = (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, email, message, website }),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28">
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

      <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal delay={0.05}>
          <div className="glass glass-sheen flex h-full flex-col rounded-3xl p-7 sm:p-8">
            <ul className="space-y-5">
              {dict.details.map((d, i) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-gray-600">
                    <Icon path={detailIcons[i]} />
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-wide text-navy/45">
                      {d.label}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-navy/90">
                      {d.value}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form
            className="glass glass-sheen flex h-full flex-col gap-4 rounded-3xl p-7 sm:p-8"
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={dict.form.name}
                className="glass rounded-xl px-5 py-3.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
              />
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={dict.form.email}
                className="glass rounded-xl px-5 py-3.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
              />
            </div>
            <input
              type="text"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={dict.form.company}
              className="glass rounded-xl px-5 py-3.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
            />
            <textarea
              name="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={dict.form.message}
              className="glass flex-1 resize-none rounded-xl px-5 py-3.5 text-sm text-navy placeholder:text-navy/40 focus:outline-none focus:ring-2 focus:ring-sky/40"
            />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className="glass-strong glass-sheen self-start rounded-xl px-7 py-3.5 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? dict.form.sending : dict.form.submit}
            </button>
            {status === "success" && (
              <p className="text-sm font-medium text-emerald-600">{dict.form.success}</p>
            )}
            {status === "error" && (
              <p className="text-sm font-medium text-red-600">{dict.form.error}</p>
            )}
            <p className="text-xs text-navy/40">{dict.form.disclaimer}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
