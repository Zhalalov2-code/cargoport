"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// Постер-заглушка (видна до загрузки видео и на reduced-motion) — «Земля из космоса»
const POSTER =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=70";

// Основной ролик — локальный 3D-глобус (лежит в /public), запасной — стоковый CDN
const SOURCES = [
  "/hero-planet.mp4",
  "https://videos.pexels.com/video-files/1851190/1851190-hd_1280_720_25fps.mp4",
];

// Скорость воспроизведения фонового ролика
const PLAYBACK_RATE = 1;
// Длительность кроссфейда на «шве» цикла (сек)
const FADE = 0.7;

// За сколько секунд до стыка начинаем грузить второй ролик — раньше, чем
// стартует сам кроссфейд, чтобы он успел забуфериться без рывка.
const PRELOAD_LEAD = 1.5;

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
  const aRef = useRef<HTMLVideoElement>(null);
  const bRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  // Второй ролик монтируем в DOM только тогда, когда он реально скоро
  // понадобится — иначе браузер с первого кадра качает и декодирует сразу
  // два видео параллельно, и это главная причина подтормаживания на входе.
  const [secondMounted, setSecondMounted] = useState(false);

  useEffect(() => {
    if (reduced || failed) return;
    const a = aRef.current;
    if (!a) return;

    a.playbackRate = PLAYBACK_RATE;
    a.style.opacity = "1";

    const start = a.play();
    if (start && typeof start.catch === "function") start.catch(() => {});

    // Второй ролик монтируем не сразу, а незадолго до реального стыка —
    // так декодеру не приходится тянуть два потока одновременно с первого кадра.
    let timer: ReturnType<typeof setTimeout> | null = null;
    const scheduleSecond = () => {
      if (!a.duration) return;
      const delay = Math.max(0, a.duration - FADE - PRELOAD_LEAD) * 1000;
      timer = setTimeout(() => setSecondMounted(true), delay);
    };

    if (a.readyState >= 1) scheduleSecond();
    else a.addEventListener("loadedmetadata", scheduleSecond, { once: true });

    return () => {
      a.removeEventListener("loadedmetadata", scheduleSecond);
      if (timer) clearTimeout(timer);
    };
  }, [reduced, failed]);

  useEffect(() => {
    if (reduced || failed || !secondMounted) return;
    const a = aRef.current;
    const b = bRef.current;
    if (!a || !b) return;

    // current — видимое видео, next — второе, которое проявится на стыке
    let current = a;
    let next = b;
    let switching = false;

    b.playbackRate = PLAYBACK_RATE;
    b.style.opacity = "0";

    // Ближе к концу текущего ролика запускаем второй с нуля и плавно
    // переливаем непрозрачность — жёсткого «прыжка» цикла не видно.
    const onTime = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (v !== current || switching || !v.duration) return;
      if (v.currentTime < v.duration - FADE) return;

      switching = true;
      const finishing = current;
      const incoming = next;

      incoming.currentTime = 0;
      incoming.playbackRate = PLAYBACK_RATE;
      const p = incoming.play();
      if (p && typeof p.catch === "function") p.catch(() => {});

      // кроссфейд (transition задан в className)
      finishing.style.opacity = "0";
      incoming.style.opacity = "1";

      window.setTimeout(() => {
        finishing.pause();
        finishing.currentTime = 0;
        current = incoming;
        next = finishing;
        switching = false;
      }, FADE * 1000);
    };

    a.addEventListener("timeupdate", onTime);
    b.addEventListener("timeupdate", onTime);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      b.removeEventListener("timeupdate", onTime);
    };
  }, [reduced, failed, secondMounted]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* базовый космический градиент — виден всегда, даже если видео не загрузилось */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep via-void to-void" />

      {!failed && !reduced && (
        <>
          <video
            ref={aRef}
            className="absolute left-1/2 top-1/2 h-[62vh] w-full -translate-x-1/2 -translate-y-1/2 object-cover sm:h-full"
            style={{ opacity: 0, transition: `opacity ${FADE}s linear` }}
            muted
            playsInline
            preload="auto"
            poster={POSTER}
            onError={() => setFailed(true)}
          >
            {SOURCES.map((s) => (
              <source key={s} src={s} type="video/mp4" />
            ))}
          </video>

          {/* монтируется с задержкой — см. scheduleSecond выше */}
          {secondMounted && (
            <video
              ref={bRef}
              className="absolute left-1/2 top-1/2 h-[62vh] w-full -translate-x-1/2 -translate-y-1/2 object-cover sm:h-full"
              style={{ opacity: 0, transition: `opacity ${FADE}s linear` }}
              muted
              playsInline
              preload="auto"
              onError={() => setFailed(true)}
            >
              {SOURCES.map((s) => (
                <source key={s} src={s} type="video/mp4" />
              ))}
            </video>
          )}
        </>
      )}

      {/* если видео недоступно или включён reduced-motion — показываем постер */}
      {(failed || reduced) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={POSTER}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
      )}

      {/* лёгкий оверлей: затемняем только края и низ, центр с видео остаётся ярким */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(3,7,19,0.55) 100%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void/25 via-transparent to-void" />
    </div>
  );
}
