import { useEffect, useRef, useState } from 'react';

const CHAR_WIDTH = 70;
const CHAR_HEIGHT = 110;
const CYCLE_MS = 26000;

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function StoryWalker() {
  const trackRef = useRef(null);
  const [state, setState] = useState({
    x: 0,
    facing: 1,
    isWalking: false,
    isWaving: false,
    walkPhase: 0,
    waveAngle: 0,
    lean: 0,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    let rafId = null;
    const startTime = performance.now();

    const tick = (now) => {
      const trackWidth = trackRef.current ? trackRef.current.offsetWidth : 1440;
      const maxX = Math.max(trackWidth - CHAR_WIDTH, 0);
      const waveRightX = Math.max(maxX - 90, maxX * 0.85);
      const waveLeftX = Math.min(90, maxX * 0.15);

      const t = ((now - startTime) % CYCLE_MS) / CYCLE_MS;

      let x = 0;
      let facing = 1;
      let isWalking = false;
      let isWaving = false;
      let lean = 0;
      let waveAngle = 0;

      if (t < 0.34) {
        // Walk left -> near right edge
        const p = t / 0.34;
        x = lerp(0, waveRightX, p);
        facing = 1;
        isWalking = true;
        lean = 4;
      } else if (t < 0.46) {
        // Stop before right edge & wave to us
        const p = (t - 0.34) / 0.12;
        x = waveRightX;
        facing = 1;
        isWaving = true;
        waveAngle = -125 + Math.sin(p * Math.PI * 6) * 24;
      } else if (t < 0.52) {
        // Continue to right edge
        const p = (t - 0.46) / 0.06;
        x = lerp(waveRightX, maxX, p);
        facing = 1;
        isWalking = true;
        lean = 4;
      } else if (t < 0.84) {
        // Turn left & walk right -> near left edge
        const p = (t - 0.52) / 0.32;
        x = lerp(maxX, waveLeftX, p);
        facing = -1;
        isWalking = true;
        lean = 4;
      } else if (t < 0.94) {
        // Stop before left edge & wave to us
        const p = (t - 0.84) / 0.1;
        x = waveLeftX;
        facing = 1; // face forward to wave at viewer
        isWaving = true;
        waveAngle = -125 + Math.sin(p * Math.PI * 6) * 24;
      } else {
        // Continue to left edge
        const p = (t - 0.94) / 0.06;
        x = lerp(waveLeftX, 0, p);
        facing = -1;
        isWalking = true;
        lean = 4;
      }

      const walkPhase = isWalking ? ((now - startTime) / 220) % (Math.PI * 2) : 0;

      setState({ x, facing, isWalking, isWaving, walkPhase, waveAngle, lean });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const legStep = state.isWalking ? Math.sin(state.walkPhase) : 0;
  const leftLegY = legStep > 0 ? -1.4 * legStep : 0;
  const rightLegY = legStep < 0 ? 1.4 * legStep : 0;
  const leftLegX = legStep * 0.9;
  const rightLegX = -legStep * 0.9;
  const armSwing = state.isWalking ? legStep * 18 : 0;
  const bobY = state.isWalking ? -Math.abs(Math.sin(state.walkPhase)) * 3.5 : 0;

  return (
    <div ref={trackRef} className="story-pixel-wrap">
      <div
        className="story-walker"
        style={{
          transform: `translate3d(${state.x}px, ${bobY}px, 0) scaleX(${state.facing}) rotate(${state.lean}deg)`,
        }}
      >
        <svg
          viewBox="0 0 14 22"
          shapeRendering="crispEdges"
          style={{ width: `${CHAR_WIDTH}px`, height: `${CHAR_HEIGHT}px`, overflow: 'visible' }}
          role="img"
          aria-label="Walking pixel-art Vinit"
        >
          {/* Head & Hair */}
          <path
            d="M4 0h6v1h-6zM3 1h1v1h-1zM10 1h1v1h-1zM2 2h2v1h-2zM10 2h2v1h-2zM2 3h2v1h-2zM10 3h2v1h-2zM2 4h2v1h-2zM10 4h2v1h-2zM2 5h2v1h-2zM10 5h2v1h-2z"
            fill="#FFB300"
          />
          <path d="M4 1h6v1h-6zM4 2h6v1h-6zM4 3h6v1h-6z" fill="#17150F" />
          <path
            d="M4 4h6v1h-6zM4 5h1v1h-1zM6 5h2v1h-2zM9 5h1v1h-1zM3 6h8v1h-8zM3 7h1v1h-1zM10 7h1v1h-1zM4 8h6v1h-6zM5 9h4v1h-4z"
            fill="#C98A55"
          />
          <path d="M5 5h1v1h-1zM8 5h1v1h-1z" fill="#17150F" />
          <path d="M4 7h6v1h-6z" fill="#17150F" />

          {/* Torso */}
          <path d="M4 10h6v1h-6zM4 11h6v1h-6zM4 12h6v1h-6zM4 13h6v1h-6zM4 14h6v1h-6z" fill="#F9F5E8" />
          <path d="M4 10h1v5h-1zM9 10h1v5h-1zM4 15h6v1h-6z" fill="#4A6CC8" />

          {/* Left Arm (swings opposite to left leg) */}
          <g
            style={{
              transformOrigin: '3px 10.5px',
              transform: `rotate(${armSwing}deg)`,
            }}
          >
            <path d="M2 10h2v1h-2zM1 11h3v4h-3z" fill="#4A6CC8" />
            <path d="M1 15h2v1h-2z" fill="#C98A55" />
          </g>

          {/* Right Arm (swings while walking, raises & waves when greeting) */}
          <g
            style={{
              transformOrigin: '11px 10.5px',
              transform: `rotate(${state.isWaving ? state.waveAngle : -armSwing}deg)`,
            }}
          >
            <path d="M10 10h2v1h-2zM10 11h3v4h-3z" fill="#4A6CC8" />
            <path d="M11 15h2v1h-2z" fill="#C98A55" />
          </g>

          {/* Left Leg */}
          <g style={{ transform: `translate(${leftLegX}px, ${leftLegY}px)` }}>
            <path d="M4 16h3v4h-3z" fill="#20233F" />
            <path d="M3 20h4v1h-4z" fill="#2B3DB0" />
            <path d="M3 21h4v1h-4z" fill="#F9F5E8" />
          </g>

          {/* Right Leg */}
          <g style={{ transform: `translate(${rightLegX}px, ${rightLegY}px)` }}>
            <path d="M7 16h3v4h-3z" fill="#20233F" />
            <path d="M7 20h4v1h-4z" fill="#2B3DB0" />
            <path d="M7 21h4v1h-4z" fill="#F9F5E8" />
          </g>
        </svg>
      </div>
    </div>
  );
}
