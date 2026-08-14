"use client";

import { useEffect, useState } from "react";

type Dot = {
  id: number;
  size: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  opacity: number;
  driftX: number;
  driftY: number;
};

const DOT_COUNT = 30;

export default function BackgroundDots() {
  const [dots, setDots] = useState<Dot[]>([]);

  // Positions must be randomized on the client only (SSR output would
  // otherwise mismatch the hydrated markup), so this can't be derived
  // during render — it has to run post-mount.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDots(
      Array.from({ length: DOT_COUNT }, (_, id) => ({
        id,
        size: Math.random() * 5 + 3,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 10 + 12,
        delay: -Math.random() * 20,
        opacity: Math.random() * 0.25 + 0.15,
        driftX: Math.random() * 50 + 15,
        driftY: Math.random() * 50 + 15,
      })),
    );
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <span
          key={dot.id}
          className="absolute rounded-full bg-sky-500 [animation-name:dotFloat] [animation-timing-function:ease-in-out] [animation-iteration-count:infinite] motion-reduce:animate-none"
          style={{
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            left: `${dot.left}%`,
            top: `${dot.top}%`,
            opacity: dot.opacity,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
            ["--drift-x" as string]: `${dot.driftX}px`,
            ["--drift-y" as string]: `${dot.driftY}px`,
          }}
        />
      ))}
    </div>
  );
}
