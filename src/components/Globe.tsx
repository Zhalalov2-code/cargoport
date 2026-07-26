"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import type { Arc, Marker } from "cobe";

// Ключевые логистические хабы CargoPort (широта, долгота)
const HUBS: Record<string, [number, number]> = {
  moscow: [55.75, 37.61],
  london: [51.5, -0.12],
  newYork: [40.71, -74.0],
  shanghai: [31.23, 121.47],
  dubai: [25.2, 55.27],
  singapore: [1.35, 103.82],
  tokyo: [35.68, 139.69],
  saoPaulo: [-23.55, -46.63],
  sydney: [-33.86, 151.2],
  vilnius: [54.69, 25.28],
  mumbai: [19.07, 72.87],
  cairo: [30.04, 31.23],
  losAngeles: [34.05, -118.24],
  rotterdam: [51.95, 4.14],
};

const MARKERS: Marker[] = Object.values(HUBS).map((location) => ({
  location,
  size: 0.06,
}));

// Небесно-синий и белый оттенки для арок
const SKY: [number, number, number] = [0.35, 0.75, 1];
const WHITE: [number, number, number] = [0.85, 0.92, 1];

// Реальные торговые коридоры между хабами
const ROUTES: [keyof typeof HUBS, keyof typeof HUBS][] = [
  ["shanghai", "losAngeles"], // Транстихоокеанский
  ["shanghai", "rotterdam"], // Азия — Северная Европа
  ["singapore", "dubai"], // Малаккский пролив — Персидский залив
  ["dubai", "rotterdam"], // Ближний Восток — Европа
  ["rotterdam", "newYork"], // Трансатлантический
  ["newYork", "saoPaulo"], // Северная — Южная Америка
  ["moscow", "shanghai"], // Новый Шёлковый путь
  ["moscow", "vilnius"], // Восточная — Западная Европа
  ["mumbai", "singapore"], // Индийский океан
  ["tokyo", "losAngeles"], // Тихий океан
  ["singapore", "sydney"], // Юго-Восточная Азия — Океания
  ["cairo", "london"], // Суэц — Атлантика
  ["dubai", "mumbai"], // Аравийское море
  ["london", "newYork"], // Атлантический мост
];

const ARCS: Arc[] = ROUTES.map(([from, to], i) => ({
  from: HUBS[from],
  to: HUBS[to],
  color: i % 3 === 0 ? WHITE : SKY,
  id: `${from}-${to}`,
}));

export default function Globe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerMovement = useRef(0);
  const phiRef = useRef(0);

  useEffect(() => {
    let width = 0;
    let frame = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onResize = () => {
      width = canvas.offsetWidth;
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 18000,
      mapBrightness: 6,
      baseColor: [0.12, 0.24, 0.55], // тёмно-синяя суша
      markerColor: [0.42, 0.78, 1], // небесно-синие маркеры
      glowColor: [0.13, 0.4, 0.85], // синее свечение атмосферы
      markers: MARKERS,
      arcs: ARCS, // реальные торговые коридоры
      arcColor: SKY,
      arcWidth: 0.4,
      arcHeight: 0.5,
      markerElevation: 0.01,
    });

    // Собственный цикл анимации: cobe 2.x рендерит по вызову update()
    const tick = () => {
      if (pointerInteracting.current === null) {
        phiRef.current += 0.0035;
      }
      globe.update({
        phi: phiRef.current + pointerMovement.current,
        width: width * 2,
        height: width * 2,
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const reveal = setTimeout(() => {
      if (canvas) canvas.style.opacity = "1";
    }, 100);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(reveal);
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className={className}
      style={{ width: "100%", aspectRatio: "1", maxWidth: 640, margin: "0 auto" }}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - pointerMovement.current * 100;
          if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerMovement.current = delta / 100;
          }
        }}
        style={{
          width: "100%",
          height: "100%",
          cursor: "grab",
          contain: "layout paint size",
          opacity: 0,
          transition: "opacity 1s ease",
        }}
      />
    </div>
  );
}
