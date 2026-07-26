"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Основной ролик — локальный fly-background (лежит в /public), для мобильных —
// отдельный облегчённый ролик; запасной вариант — стоковый CDN
const SOURCES: { src: string; media?: string }[] = [
  { src: "/fly-background-mobile.mp4", media: "(max-width: 639px)" },
  { src: "/fly-background.mp4" },
  { src: "https://videos.pexels.com/video-files/1851190/1851190-hd_1280_720_25fps.mp4" },
];

// Скорость воспроизведения фонового ролика
const PLAYBACK_RATE = 1;
// Длительность плавного появления видео после загрузки (сек)
const FADE_IN = 0.7;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}
function getReducedMotionServerSnapshot() {
  return false;
}

export default function HeroVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (reduced || failed) return;
    const v = videoRef.current;
    if (!v) return;

    // Зацикливание — нативным атрибутом loop на самом видео: браузер сам
    // перезапускает ролик по достижении конца, независимо от того, успели
    // ли мы узнать duration (у некоторых файлов без "faststart" это может
    // занять время или так и не дать точное значение).
    v.muted = true;
    v.playbackRate = PLAYBACK_RATE;

    const reveal = () => {
      v.style.opacity = "1";
    };

    if (v.readyState >= 2) reveal();
    else v.addEventListener("loadeddata", reveal, { once: true });

    const start = v.play();
    if (start && typeof start.catch === "function") start.catch(() => {});

    return () => {
      v.removeEventListener("loadeddata", reveal);
    };
  }, [reduced, failed]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* нейтральная подложка на время загрузки видео (без тёмного фона) */}
      <div className="absolute inset-0 bg-white" />

      {!failed && !reduced && (
        <video
          ref={videoRef}
          className="hero-zoom absolute left-1/2 top-1/2 h-full w-full object-cover blur-[3px]"
          style={{ opacity: 0, transition: `opacity ${FADE_IN}s linear` }}
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setFailed(true)}
        >
          {SOURCES.map((s) => (
            <source key={s.src} src={s.src} media={s.media} type="video/mp4" />
          ))}
        </video>
      )}

      {/* белая дымка поверх всего видео */}
      <div className="absolute inset-0 bg-white/15" />

      {/* лёгкий оверлей: затемняем только края и низ, центр с видео остаётся ярким */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(3,7,19,0.55) 100%)",
        }}
      />
    </div>
  );
}
