import type { CSSProperties } from "react";

export default function Snowfall() {
  const snowflakes = Array.from({ length: 65 }, (_, i) => ({
    id: i,
    left: (i * 137.508) % 100,
    size: 8 + ((i * 7) % 15),
    duration: 10 + ((i * 13) % 12),
    delay: -((i * 3.7) % 22),
    opacity: 0.25 + ((i * 11) % 7) / 10,
    drift: (i % 2 === 0 ? 1 : -1) * (25 + (i % 6) * 15),
    rotation: i % 2 === 0 ? 360 : -360,
  }));

  return (
    <div className="christmas-snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="christmas-snowflake"
          style={
            {
              "--snow-left": `${flake.left}%`,
              "--snow-size": `${flake.size}px`,
              "--snow-duration": `${flake.duration}s`,
              "--snow-delay": `${flake.delay}s`,
              "--snow-opacity": flake.opacity,
              "--snow-drift": `${flake.drift}px`,
              "--snow-rotation": `${flake.rotation}deg`,
            } as CSSProperties
          }
        >
          {"\u2744\uFE0E"}
        </span>
      ))}
    </div>
  );
}