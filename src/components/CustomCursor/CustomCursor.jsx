import { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const SCALE = 0.85;

// Exact SVG hotspot offsets scaled by 0.85
const HOTSPOTS = {
  default: { x: 6 * SCALE, y: 5 * SCALE }, // tip of arrow (6, 5)
  pointer: { x: (20.3 + 8) * SCALE, y: (3.2 + 7) * SCALE }, // fingertip (20.3, 3.2) in viewBox "-8 -7 60 61"
  text: { x: 14 * SCALE, y: 29 * SCALE }, // center of I-beam (14, 29)
  grab: { x: (24 + 6) * SCALE, y: (24 + 4) * SCALE }, // center of open hand in viewBox "-6 -4 58 58"
  grabbing: { x: (24 + 6) * SCALE, y: (24 + 4) * SCALE }, // center of closed hand in viewBox "-6 -4 58 58"
};

const BURST_PETALS = [
  { angle: 0, dist: 38, opacity: 1 },
  { angle: 40, dist: 44, opacity: 0.9 },
  { angle: 80, dist: 36, opacity: 1 },
  { angle: 120, dist: 45, opacity: 0.85 },
  { angle: 160, dist: 40, opacity: 1 },
  { angle: 200, dist: 44, opacity: 0.9 },
  { angle: 240, dist: 38, opacity: 1 },
  { angle: 280, dist: 45, opacity: 0.85 },
  { angle: 320, dist: 40, opacity: 1 },
];

const BURST_STARS = [
  { angle: 20, dist: 56, scale: 0.85 },
  { angle: 140, dist: 54, scale: 0.65 },
  { angle: 260, dist: 58, scale: 0.75 },
];

const TRAIL_TYPES = ['star', 'petal', 'dot'];

function resolveCursorState(target, isPressed = false) {
  if (!target || !(target instanceof Element)) return 'default';

  const overrideEl = target.closest('[data-cursor]');
  if (overrideEl) {
    const val = overrideEl.getAttribute('data-cursor');
    if (
      val === 'native' ||
      val === 'pointer' ||
      val === 'text' ||
      val === 'grab' ||
      val === 'grabbing' ||
      val === 'default'
    ) {
      if (val === 'grab' && isPressed) return 'grabbing';
      return val;
    }
  }

  const textSelector =
    'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="color"]):not([type="file"]), textarea, [contenteditable="true"], [contenteditable=""]';
  if (target.closest(textSelector)) {
    return 'text';
  }

  const pointerSelector =
    'a[href], button, select, summary, label[for], [role="button"], [role="link"], input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], input[type="range"], input[type="file"], [tabindex]:not([tabindex="-1"])';
  if (target.closest(pointerSelector)) {
    return 'pointer';
  }

  if (target.closest('.work-cards--dragging')) {
    return 'grabbing';
  }

  if (target.closest('.work-cards')) {
    return isPressed ? 'grabbing' : 'grab';
  }

  return 'default';
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useState('default');
  const [pressed, setPressed] = useState(false);
  const [trails, setTrails] = useState([]);
  const [bursts, setBursts] = useState([]);

  const pointerRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const lastTrailPosRef = useRef({ x: -100, y: -100, time: 0 });
  const trailCounterRef = useRef(0);
  const burstCounterRef = useRef(0);
  const cursorTypeRef = useRef('default');
  const pressedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapabilities = () => {
      setEnabled(pointerQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    syncCapabilities();
    pointerQuery.addEventListener('change', syncCapabilities);
    motionQuery.addEventListener('change', syncCapabilities);

    return () => {
      pointerQuery.removeEventListener('change', syncCapabilities);
      motionQuery.removeEventListener('change', syncCapabilities);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('stoodo-cursor-active');
      return;
    }

    document.documentElement.classList.add('stoodo-cursor-active');

    const updatePosition = (x, y, type) => {
      posRef.current = { x, y };
      const el = pointerRef.current;
      if (!el) return;
      const hotspot = HOTSPOTS[type] || HOTSPOTS.default;
      el.style.transform = `translate3d(${x - hotspot.x}px, ${y - hotspot.y}px, 0)`;
    };

    const handleMouseMove = (e) => {
      const nextType = resolveCursorState(e.target, pressedRef.current);
      if (nextType !== cursorTypeRef.current) {
        cursorTypeRef.current = nextType;
        setCursorType(nextType);
      }

      if (nextType === 'native') {
        setVisible(false);
        return;
      }

      setVisible(true);
      updatePosition(e.clientX, e.clientY, nextType);

      if (reducedMotion) return;

      const now = performance.now();
      const dx = e.clientX - lastTrailPosRef.current.x;
      const dy = e.clientY - lastTrailPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 14 && now - lastTrailPosRef.current.time > 22) {
        lastTrailPosRef.current = { x: e.clientX, y: e.clientY, time: now };
        const id = ++trailCounterRef.current;
        const kind = TRAIL_TYPES[id % TRAIL_TYPES.length];
        const rot = ((id * 55) % 360) - 180;

        setTrails((prev) => [
          ...prev.slice(-11), // keep up to 12 doodles alive for a longer flowing tail
          { id, x: e.clientX, y: e.clientY, kind, rot },
        ]);

        window.setTimeout(() => {
          setTrails((prev) => prev.filter((item) => item.id !== id));
        }, 720);
      }
    };

    const handleMouseDown = (e) => {
      if (e.button !== 0) return;
      if (cursorTypeRef.current === 'native') return;

      pressedRef.current = true;
      setPressed(true);
      if (cursorTypeRef.current === 'grab') {
        cursorTypeRef.current = 'grabbing';
        setCursorType('grabbing');
      }

      if (!reducedMotion) {
        const id = ++burstCounterRef.current;
        setBursts((prev) => [...prev.slice(-2), { id, x: e.clientX, y: e.clientY }]);
        window.setTimeout(() => {
          setBursts((prev) => prev.filter((item) => item.id !== id));
        }, 500);
      }
    };

    const handleMouseUp = (e) => {
      pressedRef.current = false;
      setPressed(false);
      const nextType = resolveCursorState(e.target, false);
      if (nextType !== cursorTypeRef.current) {
        cursorTypeRef.current = nextType;
        setCursorType(nextType);
      }
    };

    const handleMouseLeave = () => {
      pressedRef.current = false;
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      document.documentElement.classList.remove('stoodo-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
    };
  }, [enabled, reducedMotion]);

  if (!enabled) return null;

  return (
    <div className="stoodo-cursor-layer" aria-hidden="true">
      {/* Shared SVG sprite definitions from st00do cursor set */}
      <svg className="stoodo-cursor-defs" width="0" height="0">
        <defs>
          <symbol id="stoodo-fl" viewBox="-11 -11 22 22">
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(0)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(30)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(60)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(90)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(120)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(150)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(180)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(210)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(240)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(270)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(300)" fill="#F5B81C" stroke="#C98A06" strokeWidth="0.6" />
            <ellipse cx="0" cy="-6.8" rx="2.7" ry="4.2" transform="rotate(330)" fill="#FFD968" stroke="#C98A06" strokeWidth="0.6" />
            <circle cx="0" cy="0" r="4.6" fill="#6A3F1E" stroke="#3E2410" strokeWidth="0.7" />
            <circle cx="2" cy="0" r="0.5" fill="#3E2410" />
            <circle cx="1" cy="1.7" r="0.5" fill="#3E2410" />
            <circle cx="-1" cy="1.7" r="0.5" fill="#3E2410" />
            <circle cx="-2" cy="0" r="0.5" fill="#3E2410" />
            <circle cx="-1" cy="-1.7" r="0.5" fill="#3E2410" />
            <circle cx="1" cy="-1.7" r="0.5" fill="#3E2410" />
          </symbol>

          <path id="stoodo-arrow-p" d="M6 5L6 40L15 31.5L22 46L30 42.5L23 28.5L35 28Z" />
          <path
            id="stoodo-hand-p"
            d="M15.5 22L15.5 8C15.5 5 17.5 3.2 20.3 3.2C23.1 3.2 25.1 5 25.1 8L25.1 18.5C25.8 17.3 27.2 16.6 28.8 16.6C31 16.6 32.6 18 32.9 19.8C33.7 19 35 18.6 36.2 18.6C38.3 18.6 40 20 40.3 21.9C41 21.4 42 21.2 42.9 21.2C45.2 21.2 46.6 22.9 46.6 25L46.6 33C46.6 40.5 42 46 36.5 47.5L36.5 50L19 50L19 46.8C15.5 45 12.5 41 10 36.5L5.2 28C4.2 26 5.2 24.2 7 23.5C8.8 22.8 10.6 23.6 11.6 25L15.5 30Z"
          />
          <path id="stoodo-ib-p" d="M4 11H24V16H17.5V42H24V47H4V42H10.5V16H4Z" />
          <path
            id="stoodo-star"
            d="M0 -6Q1.7 -1.7 6 0Q1.7 1.7 0 6Q-1.7 1.7 -6 0Q-1.7 -1.7 0 -6Z"
            fill="#FFD968"
            stroke="#C98A06"
            strokeWidth="0.8"
            strokeLinejoin="round"
          />
          <path
            id="stoodo-petal"
            d="M0 -11C5 -6 5.8 1.5 0 9.5C-5.8 1.5 -5 -6 0 -11Z"
            fill="#F5B81C"
            stroke="#C98A06"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <g id="stoodo-bud">
            <path
              d="M-5 0C-6.2 -4 -3.6 -7.6 0 -8.6C3.6 -7.6 6.2 -4 5 0Z"
              fill="#F5B81C"
              stroke="#C98A06"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M0 -8.6C-1.9 -5.2 -1.9 -2.2 0 0C1.9 -2.2 1.9 -5.2 0 -8.6Z"
              fill="#FFD968"
              stroke="#C98A06"
              strokeWidth="0.6"
            />
          </g>

          <g id="stoodo-c-arrow">
            <use href="#stoodo-arrow-p" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="6.2" strokeLinejoin="round" />
            <use href="#stoodo-arrow-p" fill="#1E2A6B" stroke="#F5B81C" strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M10.6 14V30" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <use href="#stoodo-fl" x="24.55" y="35.55" width="20.9" height="20.9" />
          </g>

          <g id="stoodo-c-hand">
            <use href="#stoodo-hand-p" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="6.2" strokeLinejoin="round" />
            <use href="#stoodo-hand-p" fill="#1E2A6B" stroke="#F5B81C" strokeWidth="2.8" strokeLinejoin="round" />
            <use
              href="#stoodo-hand-p"
              transform="translate(26 27) scale(.82) translate(-26 -27)"
              fill="none"
              stroke="#F5B81C"
              strokeWidth="1"
              strokeDasharray="2.2 2.4"
              strokeLinecap="round"
              opacity="0.85"
            />
            <use href="#stoodo-fl" x="23.66" y="21.66" width="9.68" height="9.68" />
            <path
              d="M33.5 50C29.5 47.5 29.5 42 33 40.5C35 43.5 35.5 47 33.5 50Z"
              fill="#4F9A3A"
              stroke="#2F6B22"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <use href="#stoodo-fl" x="32.24" y="32.24" width="14.52" height="14.52" />
            <use href="#stoodo-star" transform="translate(32 5) scale(.77)" />
            <use href="#stoodo-star" transform="translate(2.5 28) scale(.6)" />
            <use href="#stoodo-star" transform="translate(10 15) scale(.37)" />
            <g stroke="#F5B81C" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12.5 .5L10.2 -2.6" />
              <path d="M8.6 5.5L4.6 3.8" />
              <path d="M7.8 11.5L3.4 11" />
            </g>
          </g>

          <g id="stoodo-c-text">
            <use href="#stoodo-ib-p" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="6.2" strokeLinejoin="round" />
            <use href="#stoodo-ib-p" fill="#1E2A6B" stroke="#F5B81C" strokeWidth="2.8" strokeLinejoin="round" />
            <use href="#stoodo-bud" transform="translate(14 8.6)" />
            <use href="#stoodo-bud" transform="translate(14 49.4) scale(1 -1)" />
          </g>

          <path
            id="stoodo-grab-p"
            d="M12.5 26L12.5 13C12.5 10.6 14.2 9 16.4 9C18.6 9 20.2 10.6 20.2 13L20.2 21L20.8 8.5C20.8 6 22.6 4.4 24.9 4.4C27.2 4.4 29 6 29 8.5L29 21L29.8 10.5C29.8 8.1 31.6 6.5 33.9 6.5C36.2 6.5 37.9 8.1 37.9 10.5L37.9 23L38.8 15.5C38.8 13.3 40.5 11.8 42.6 11.8C44.7 11.8 46.2 13.4 46.2 15.6L46.2 31C46.2 40.2 40.4 46.5 33.2 48L19.5 48C15.4 46.2 12 42 9.4 37.2L4.6 29.2C3.5 27.2 4.5 25.2 6.4 24.6C8.2 24 10.1 24.8 11.2 26.4L12.5 28.4Z"
          />
          <g id="stoodo-c-grab">
            <use href="#stoodo-grab-p" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="6.2" strokeLinejoin="round" />
            <use href="#stoodo-grab-p" fill="#1E2A6B" stroke="#F5B81C" strokeWidth="2.8" strokeLinejoin="round" />
            <use
              href="#stoodo-grab-p"
              transform="translate(26 27) scale(.82) translate(-26 -27)"
              fill="none"
              stroke="#F5B81C"
              strokeWidth="1"
              strokeDasharray="2.2 2.4"
              strokeLinecap="round"
              opacity="0.85"
            />
            <path
              d="M33.5 48C29.5 45.5 29.5 40.2 33 38.7C35 41.7 35.5 45 33.5 48Z"
              fill="#4F9A3A"
              stroke="#2F6B22"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
            <use href="#stoodo-fl" x="20.5" y="25.5" width="14.5" height="14.5" />
            <use href="#stoodo-star" transform="translate(8 14) scale(.55)" />
            <use href="#stoodo-star" transform="translate(44 6) scale(.48)" />
          </g>

          <path
            id="stoodo-grabbing-p"
            d="M12.5 26C12.5 21.5 15.2 19 18.8 19C20.4 19 21.8 19.6 22.8 20.6C23.7 18.7 25.6 17.6 27.9 17.6C30 17.6 31.8 18.6 32.7 20.3C33.6 18.9 35.2 18.1 37 18.1C39.2 18.1 40.9 19.4 41.6 21.4C42.4 20.9 43.3 20.6 44.3 20.6C46.5 20.6 48 22.3 48 24.8L48 32.5C48 40.5 42.2 46.2 35.2 47.6L19.8 47.6C15.5 46 11.8 41.6 9.5 36.8L6.5 31C5.4 28.9 6.5 26.8 8.5 26.2C10.2 25.7 11.8 26.5 12.5 28Z"
          />
          <g id="stoodo-c-grabbing">
            <use href="#stoodo-grabbing-p" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="6.2" strokeLinejoin="round" />
            <use href="#stoodo-grabbing-p" fill="#1E2A6B" stroke="#F5B81C" strokeWidth="2.8" strokeLinejoin="round" />
            <path
              d="M19 24.5V29.5M26.5 23.2V29.5M34 23.5V29.5M41 25V29.5"
              stroke="#F5B81C"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.85"
            />
            <use href="#stoodo-fl" x="21.5" y="30.5" width="14.5" height="14.5" />
            <use href="#stoodo-star" transform="translate(8 20) scale(.5)" />
          </g>
        </defs>
      </svg>

      {/* Cursor trail doodles */}
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="stoodo-cursor-trail"
          style={{
            left: trail.x,
            top: trail.y,
            '--trail-rot': `${trail.rot}deg`,
          }}
        >
          {trail.kind === 'star' && (
            <svg width="14" height="14" viewBox="-7 -7 14 14">
              <use href="#stoodo-star" />
            </svg>
          )}
          {trail.kind === 'petal' && (
            <svg width="14" height="18" viewBox="-7 -12 14 23">
              <use href="#stoodo-petal" transform="scale(0.65)" />
            </svg>
          )}
          {trail.kind === 'dot' && (
            <svg width="10" height="10" viewBox="0 0 10 10">
              <circle cx="5" cy="5" r="3.5" fill="#1E2A6B" stroke="#FFF3D1" strokeWidth="1" />
            </svg>
          )}
        </div>
      ))}

      {/* Click petal + star burst */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="stoodo-cursor-burst"
          style={{ left: burst.x, top: burst.y }}
        >
          {BURST_PETALS.map((p, idx) => (
            <svg
              key={`p-${idx}`}
              className="stoodo-burst-item"
              width="12"
              height="20"
              viewBox="-7 -12 14 23"
              style={{
                '--burst-angle': `${p.angle}deg`,
                '--burst-dist': `${p.dist}px`,
                opacity: p.opacity,
              }}
            >
              <use href="#stoodo-petal" transform="scale(0.75)" />
            </svg>
          ))}
          {BURST_STARS.map((s, idx) => (
            <svg
              key={`s-${idx}`}
              className="stoodo-burst-item"
              width="14"
              height="14"
              viewBox="-7 -7 14 14"
              style={{
                '--burst-angle': `${s.angle}deg`,
                '--burst-dist': `${s.dist}px`,
              }}
            >
              <use href="#stoodo-star" transform={`scale(${s.scale})`} />
            </svg>
          ))}
        </div>
      ))}

      {/* Active cursor pointer */}
      <div
        ref={pointerRef}
        className="stoodo-cursor-pointer"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          className={[
            'stoodo-cursor-inner',
            cursorType === 'pointer' ? 'stoodo-cursor-inner--pointer' : '',
            cursorType === 'grab' ? 'stoodo-cursor-inner--grab' : '',
            cursorType === 'grabbing' ? 'stoodo-cursor-inner--grabbing' : '',
            pressed ? 'stoodo-cursor-inner--pressed' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {cursorType === 'pointer' ? (
            <svg
              viewBox="-8 -7 60 61"
              width={60 * SCALE}
              height={61 * SCALE}
            >
              <use href="#stoodo-c-hand" />
            </svg>
          ) : cursorType === 'grab' ? (
            <svg
              viewBox="-6 -4 58 58"
              width={58 * SCALE}
              height={58 * SCALE}
            >
              <use href="#stoodo-c-grab" />
            </svg>
          ) : cursorType === 'grabbing' ? (
            <svg
              viewBox="-6 -4 58 58"
              width={58 * SCALE}
              height={58 * SCALE}
            >
              <use href="#stoodo-c-grabbing" />
            </svg>
          ) : cursorType === 'text' ? (
            <svg
              viewBox="0 0 28 58"
              width={28 * SCALE}
              height={58 * SCALE}
            >
              <use href="#stoodo-c-text" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 50 58"
              width={50 * SCALE}
              height={58 * SCALE}
            >
              <use href="#stoodo-c-arrow" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
