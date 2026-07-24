"use client";

import { useMemo } from "react";

type Star = {
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
};

export default function StarField({ count = 90 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    // детерминированный псевдослучай, чтобы SSR и клиент совпали
    let seed = 20260723;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    return Array.from({ length: count }).map(() => ({
      top: `${rand() * 100}%`,
      left: `${rand() * 100}%`,
      size: rand() * 2.2 + 0.6,
      delay: `${rand() * 5}s`,
      duration: `${rand() * 4 + 3}s`,
      opacity: rand() * 0.6 + 0.2,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* далёкая туманность */}
      <div
        className="absolute -top-1/3 left-1/2 h-[900px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,0.28) 0%, rgba(56,189,248,0.10) 35%, transparent 70%)",
          animation: "aurora 26s ease-in-out infinite",
        }}
      />
      <div
        className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)",
          animation: "aurora 34s ease-in-out infinite reverse",
        }}
      />

      {/* звёзды */}
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: s.delay,
            animationDuration: s.duration,
            boxShadow: "0 0 6px rgba(255,255,255,0.8)",
          }}
        />
      ))}

      {/* падающие звёзды */}
      {[0, 1].map((i) => (
        <span
          key={`shoot-${i}`}
          className="absolute h-[2px] w-[120px] rounded-full"
          style={{
            top: `${12 + i * 20}%`,
            left: `${70 + i * 12}%`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.9), transparent)",
            animation: `shoot ${6 + i * 3}s ease-in ${i * 4 + 2}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
