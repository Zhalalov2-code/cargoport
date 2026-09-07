"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Основной ролик — локальный fly-background (лежит в /public), для мобильных —
// отдельный облегчённый ролик; запасной вариант — стоковый CDN.
// Источник выбирается вручную в JS (см. эффект ниже), а не через атрибут
// media у <source>: Safari/iOS ненадёжно его учитывает и может подгрузить
// десктопный ролик на телефоне.
const DESKTOP_SRC = "/fly-background.mp4";
const MOBILE_SRC = "/fly-background-mobile.mp4";
const FALLBACK_SRC =
  "https://videos.pexels.com/video-files/1851190/1851190-hd_1280_720_25fps.mp4";
const MOBILE_QUERY = "(max-width: 639px)";

// Скорость воспроизведения фонового ролика
const PLAYBACK_RATE = 1;
// Длительность плавного появления видео после загрузки (сек)
const FADE_IN = 0.7;
// Если видео не готово к показу за это время (iOS может заблокировать
// автовоспроизведение в режиме энергосбережения/экономии трафика) —
// не оставляем белый экран, а показываем запасной фон.
const READY_TIMEOUT = 5000;

// Мобильный ролик снят с зумом внутри самого видео: обычный loop даёт
// резкий скачок с конца (макс. зум) на начало (мин. зум). Поэтому для него
// вместо loop проигрываем "бумерангом" — вперёд, затем назад и снова вперёд.
// Обратное воспроизведение эмулируем вручную через currentTime, так как
// отрицательный playbackRate в браузерах (особенно в iOS Safari) не работает.
const REVERSE_FPS = 15;
const REVERSE_FRAME_TIME = 1 / REVERSE_FPS;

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

    // Зацикливание: для десктопного/запасного ролика — нативным атрибутом
    // loop, для мобильного (с зумом внутри клипа) — бумерангом, см. ниже.
    v.muted = true;
    v.playbackRate = PLAYBACK_RATE;

    const isMobile = window.matchMedia(MOBILE_QUERY).matches;
    const primary = isMobile ? MOBILE_SRC : DESKTOP_SRC;
    const candidates = [primary, DESKTOP_SRC, FALLBACK_SRC].filter(
      (src, i, arr) => arr.indexOf(src) === i
    );
    let candidateIndex = 0;
    let boomerangActive = false;
    let rafId: number | null = null;
    let lastTs: number | null = null;

    const reveal = () => {
      v.style.opacity = "1";
    };

    const cancelBoomerang = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTs = null;
    };

    const stepBackward = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      if (dt < REVERSE_FRAME_TIME) {
        rafId = requestAnimationFrame(stepBackward);
        return;
      }
      lastTs = ts;
      const next = v.currentTime - dt * PLAYBACK_RATE;
      if (next <= 0.02) {
        rafId = null;
        v.currentTime = 0;
        const start = v.play();
        if (start && typeof start.catch === "function") start.catch(() => {});
        return;
      }
      v.currentTime = next;
      rafId = requestAnimationFrame(stepBackward);
    };

    const handleEnded = () => {
      if (!boomerangActive) return;
      lastTs = null;
      rafId = requestAnimationFrame(stepBackward);
    };

    const tryNextSource = () => {
      cancelBoomerang();
      if (candidateIndex >= candidates.length) {
        setFailed(true);
        return;
      }
      const src = candidates[candidateIndex];
      candidateIndex += 1;
      boomerangActive = src === MOBILE_SRC;
      v.loop = !boomerangActive;
      v.src = src;
      v.load();
      const start = v.play();
      if (start && typeof start.catch === "function") start.catch(() => {});
    };

    v.addEventListener("loadeddata", reveal);
    v.addEventListener("error", tryNextSource);
    v.addEventListener("ended", handleEnded);

    tryNextSource();

    const readyTimer = window.setTimeout(() => {
      if (v.readyState < 2) setFailed(true);
    }, READY_TIMEOUT);

    return () => {
      v.removeEventListener("loadeddata", reveal);
      v.removeEventListener("error", tryNextSource);
      v.removeEventListener("ended", handleEnded);
      cancelBoomerang();
      window.clearTimeout(readyTimer);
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
          poster="/services/airport.jpg"
          muted
          playsInline
          preload="auto"
        />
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
