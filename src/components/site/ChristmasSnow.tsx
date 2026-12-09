import type { CSSProperties } from "react";

const SNOWFLAKES = [
  { left: "4%", size: "12px", duration: "13s", delay: "-2s", opacity: 0.55 },
  { left: "11%", size: "16px", duration: "16s", delay: "-7s", opacity: 0.45 },
  { left: "18%", size: "10px", duration: "11s", delay: "-4s", opacity: 0.6 },
  { left: "26%", size: "14px", duration: "15s", delay: "-9s", opacity: 0.4 },
  { left: "34%", size: "18px", duration: "18s", delay: "-1s", opacity: 0.35 },
  { left: "42%", size: "11px", duration: "12s", delay: "-6s", opacity: 0.55 },
  { left: "51%", size: "15px", duration: "14s", delay: "-11s", opacity: 0.45 },
  { left: "59%", size: "10px", duration: "10s", delay: "-3s", opacity: 0.6 },
  { left: "67%", size: "16px", duration: "17s", delay: "-8s", opacity: 0.4 },
  { left: "75%", size: "12px", duration: "13s", delay: "-5s", opacity: 0.5 },
  { left: "83%", size: "14px", duration: "15s", delay: "-10s", opacity: 0.45 },
  { left: "92%", size: "11px", duration: "12s", delay: "-1.5s", opacity: 0.55 },
];

export function ChristmasSnow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake, i) => (
        <span
          key={i}
          className="animate-snowfall absolute -top-6 text-white drop-shadow-[0_1px_4px_rgba(15,23,42,0.25)]"
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              opacity: flake.opacity,
              "--snow-duration": flake.duration,
              "--snow-delay": flake.delay,
            } as CSSProperties
          }
        >
          ❄
        </span>
      ))}
    </div>
  );
}
