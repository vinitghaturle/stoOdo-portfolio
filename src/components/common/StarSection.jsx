import { useMemo } from "react";
import "./StarSection.css";

const STAR_COUNT = 180;
const STAR_COLORS = ["#ffffff", "#fff6d6", "#dbe9ff", "#ffdca8"];

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function StarSection({ children, height }) {
  const stars = useMemo(() => {
    const rand = seededRandom(20261218);
    return Array.from({ length: STAR_COUNT }, (_, i) => {
      const isSparkle = i % 15 === 0;
      const size = isSparkle ? 6 + rand() * 6 : 1 + rand() * 2.5;
      const maxOp = 0.45 + rand() * 0.55;
      const minOp = Math.max(0.1, maxOp * (0.2 + rand() * 0.35));
      const color = STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)];

      return {
        id: i,
        isSparkle,
        left: `${(rand() * 100).toFixed(2)}%`,
        top: `${(rand() * 100).toFixed(2)}%`,
        size: `${size.toFixed(1)}px`,
        color,
        glow: size > 2.2 ? `0 0 ${(size * 2.2).toFixed(1)}px ${color}` : "none",
        dur: `${(2.4 + rand() * 3.8).toFixed(2)}s`,
        delay: `${(-rand() * 5).toFixed(2)}s`,
        minOp: minOp.toFixed(2),
        maxOp: maxOp.toFixed(2),
      };
    });
  }, []);

  const resolvedHeight = height ?? (children ? undefined : "100vh");

  return (
    <section
      className="star-section"
      style={resolvedHeight ? { height: resolvedHeight } : undefined}
      aria-label="Star section"
    >
      <div className="star-underlay" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className={star.isSparkle ? "star-sparkle" : "star-dot"}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: star.glow,
              "--twinkle-dur": star.dur,
              "--twinkle-delay": star.delay,
              "--star-min-op": star.minOp,
              "--star-max-op": star.maxOp,
            }}
          />
        ))}
      </div>
      {children ? <div className="star-content">{children}</div> : null}
    </section>
  );
}
