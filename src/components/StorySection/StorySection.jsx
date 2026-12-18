import { useEffect, useRef, useState } from 'react';
import TimeBadge from '../common/TimeBadge.jsx';
import StoryWalker from './StoryWalker.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './StorySection.css';

function clamp01(val) {
  return Math.max(0, Math.min(1, val));
}

function lineStyle(progress, start, end, extraTransform = '') {
  const p = clamp01((progress - start) / (end - start));
  const blur = ((1 - p) * 18).toFixed(2);
  const y = ((1 - p) * 24).toFixed(2);
  return {
    opacity: p,
    filter: `blur(${blur}px)`,
    transform: `${extraTransform ? `${extraTransform} ` : ''}translateY(${y}px)`,
  };
}

export default function StorySection() {
  const headingRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setScrollProgress(1);
      return undefined;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = headingRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const startTop = vh * 0.95;
      const endTop = vh * 0.28;
      const next = clamp01((startTop - rect.top) / (startTop - endTop));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="story" className="story-section">
      <svg
        viewBox="0 0 1440 400"
        preserveAspectRatio="xMidYMin slice"
        className="story-dusk-sky"
        aria-hidden="true"
      >
        <rect width="1440" height="400" fill="#F7C25B" />
        <path
          d="M0,400 L0,113.1 L28,116.9 L77,114.4 L105,115.3 L156,114.5 L207,119.6 L236,118.4 L276,117.1 L336,113.9 L360,122.4 L399,115.0 L435,116.6 L493,115.1 L525,118.8 L569,122.5 L623,116.6 L654,121.4 L714,113.3 L764,121.7 L812,115.2 L864,120.3 L895,119.4 L927,113.4 L963,116.3 L1002,119.5 L1056,122.6 L1115,122.9 L1167,116.1 L1198,119.2 L1241,119.7 L1269,114.9 L1326,119.0 L1375,114.0 L1413,122.1 L1461,122.9 L1480,400 Z"
          fill="#F09A40"
        />
        <path
          d="M0,400 L0,217.8 L32,220.0 L88,222.0 L138,218.0 L180,225.4 L223,226.4 L279,220.7 L303,224.6 L331,217.1 L382,225.4 L436,226.5 L467,217.8 L496,226.8 L524,218.6 L548,217.5 L574,220.5 L604,220.1 L661,218.7 L714,224.4 L759,222.8 L810,222.9 L843,220.3 L876,221.0 L935,221.3 L962,221.8 L1015,221.5 L1064,217.9 L1090,223.6 L1116,220.0 L1154,218.9 L1179,217.1 L1237,223.9 L1296,221.9 L1354,225.6 L1400,222.3 L1443,219.3 L1480,400 Z"
          fill="#D96A58"
        />
        <g transform="translate(180 60) scale(1.2)" fill="#FFF3D0" stroke="#17150F" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M0,40 C-4,20 22,12 34,24 C40,0 80,0 88,26 C112,18 130,40 112,48 L8,48 C2,48 0,44 0,40 Z" id="cloud" />
        </g>
        <g transform="translate(1010 120) scale(0.9)" fill="#FFF3D0" stroke="#17150F" strokeWidth="2.6" strokeLinejoin="round">
          <path d="M0,40 C-4,20 22,12 34,24 C40,0 80,0 88,26 C112,18 130,40 112,48 L8,48 C2,48 0,44 0,40 Z" id="cloud1" />
        </g>
        <g transform="translate(640 70) scale(1)">
          <g className="story-bird story-bird--1">
            <path d="M0,0 Q8,-10 16,0 Q24,-10 32,0" fill="none" stroke="#17150F" strokeWidth="2.8" strokeLinecap="round" id="bird">
              <animate
                attributeName="d"
                dur="0.85s"
                repeatCount="indefinite"
                values="M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,-9 Q8,-4 16,0 Q24,-4 32,-9; M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,3 Q8,-10 16,0 Q24,-10 32,3; M0,0 Q8,-10 16,0 Q24,-10 32,0"
              />
            </path>
          </g>
        </g>
        <g transform="translate(690 96) scale(0.8)">
          <g className="story-bird story-bird--2">
            <path d="M0,0 Q8,-10 16,0 Q24,-10 32,0" fill="none" stroke="#17150F" strokeWidth="2.8" strokeLinecap="round" id="bird1">
              <animate
                attributeName="d"
                dur="0.95s"
                begin="-0.3s"
                repeatCount="indefinite"
                values="M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,-9 Q8,-4 16,0 Q24,-4 32,-9; M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,3 Q8,-10 16,0 Q24,-10 32,3; M0,0 Q8,-10 16,0 Q24,-10 32,0"
              />
            </path>
          </g>
        </g>
        <g transform="translate(760 62) scale(0.7)">
          <g className="story-bird story-bird--3">
            <path d="M0,0 Q8,-10 16,0 Q24,-10 32,0" fill="none" stroke="#17150F" strokeWidth="2.8" strokeLinecap="round" id="bird2">
              <animate
                attributeName="d"
                dur="0.78s"
                begin="-0.6s"
                repeatCount="indefinite"
                values="M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,-9 Q8,-4 16,0 Q24,-4 32,-9; M0,0 Q8,-10 16,0 Q24,-10 32,0; M0,3 Q8,-10 16,0 Q24,-10 32,3; M0,0 Q8,-10 16,0 Q24,-10 32,0"
              />
            </path>
          </g>
        </g>
        <g>
          <line x1="328" y1="321" x2="309" y2="321" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="330" y1="293" x2="310" y2="289" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="336" y1="271" x2="309" y2="262" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="352" y1="239" x2="319" y2="217" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="367" y1="220" x2="351" y2="205" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="385" y1="204" x2="370" y2="185" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="403" y1="193" x2="394" y2="176" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="428" y1="182" x2="415" y2="140" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="461" y1="176" x2="458" y2="136" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="486" y1="177" x2="489" y2="155" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="507" y1="181" x2="516" y2="147" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="536" y1="192" x2="555" y2="155" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="559" y1="207" x2="571" y2="193" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="576" y1="223" x2="603" y2="199" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="591" y1="243" x2="609" y2="232" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="602" y1="266" x2="620" y2="260" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="610" y1="297" x2="652" y2="291" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <line x1="612" y1="319" x2="637" y2="319" stroke="#FFF1B0" strokeWidth="6" strokeLinecap="round" />
          <circle cx="470" cy="318" r="128" fill="#FFD23F" stroke="#17150F" strokeWidth="3.4" />
        </g>
        <path d="M0,340 C150,270 310,262 540,330 S920,262 1120,310 S1360,290 1440,300 V400 H0Z" fill="#4B2D7A" />
        <path d="M0,372 C240,346 520,366 760,368 S1180,344 1440,366 V400 H0Z" fill="#1A1E5E" />
      </svg>

      <svg
        viewBox="0 0 1440 1010"
        preserveAspectRatio="xMidYMin slice"
        className="story-stars"
        aria-hidden="true"
      >
        <circle cx="874" cy="614" r="2.2" fill="#F9F5E8" />
        <path transform="translate(69 680)" d="M0,-8.381438779380236 Q0,0 8.381438779380236,0 Q0,0 0,8.381438779380236 Q0,0 -8.381438779380236,0 Q0,0 0,-8.381438779380236 Z" fill="#F9F5E8" />
        <circle cx="282" cy="684" r="1.5" fill="#F9F5E8" />
        <circle cx="295" cy="498" r="1.6" fill="#F9F5E8" />
        <path transform="translate(135 662)" d="M0,-14.856674415313911 Q0,0 14.856674415313911,0 Q0,0 0,14.856674415313911 Q0,0 -14.856674415313911,0 Q0,0 0,-14.856674415313911 Z" fill="#F9F5E8" />
        <path transform="translate(161 802)" d="M0,-7.634649033359343 Q0,0 7.634649033359343,0 Q0,0 0,7.634649033359343 Q0,0 -7.634649033359343,0 Q0,0 0,-7.634649033359343 Z" fill="#F9F5E8" />
        <path transform="translate(108 739)" d="M0,-14.792155468706607 Q0,0 14.792155468706607,0 Q0,0 0,14.792155468706607 Q0,0 -14.792155468706607,0 Q0,0 0,-14.792155468706607 Z" fill="#F9F5E8" />
        <path transform="translate(682 502)" d="M0,-13.148086357346553 Q0,0 13.148086357346553,0 Q0,0 0,13.148086357346553 Q0,0 -13.148086357346553,0 Q0,0 0,-13.148086357346553 Z" fill="#FFD23F" />
        <circle cx="84" cy="594" r="2.6" fill="#F9F5E8" />
        <circle cx="985" cy="586" r="1.8" fill="#F9F5E8" />
        <path transform="translate(1293 476)" d="M0,-13.0060816654848 Q0,0 13.0060816654848,0 Q0,0 0,13.0060816654848 Q0,0 -13.0060816654848,0 Q0,0 0,-13.0060816654848 Z" fill="#F9F5E8" />
        <circle cx="1073" cy="681" r="1.4" fill="#F9F5E8" />
        <circle cx="187" cy="474" r="2.0" fill="#F9F5E8" />
        <circle cx="1352" cy="438" r="2.0" fill="#F9F5E8" />
        <path transform="translate(1013 620)" d="M0,-10.916163117074394 Q0,0 10.916163117074394,0 Q0,0 0,10.916163117074394 Q0,0 -10.916163117074394,0 Q0,0 0,-10.916163117074394 Z" fill="#FFD23F" />
        <circle cx="437" cy="635" r="1.9" fill="#F9F5E8" />
        <circle cx="128" cy="525" r="1.6" fill="#F9F5E8" />
        <path transform="translate(734 475)" d="M0,-13.232417906830591 Q0,0 13.232417906830591,0 Q0,0 0,13.232417906830591 Q0,0 -13.232417906830591,0 Q0,0 0,-13.232417906830591 Z" fill="#FFD23F" />
        <path transform="translate(704 582)" d="M0,-13.147051417961741 Q0,0 13.147051417961741,0 Q0,0 0,13.147051417961741 Q0,0 -13.147051417961741,0 Q0,0 0,-13.147051417961741 Z" fill="#FFD23F" />
        <path transform="translate(476 866)" d="M0,-13.20695717817869 Q0,0 13.20695717817869,0 Q0,0 0,13.20695717817869 Q0,0 -13.20695717817869,0 Q0,0 0,-13.20695717817869 Z" fill="#F9F5E8" />
        <path transform="translate(690 807)" d="M0,-13.249498823611289 Q0,0 13.249498823611289,0 Q0,0 0,13.249498823611289 Q0,0 -13.249498823611289,0 Q0,0 0,-13.249498823611289 Z" fill="#F9F5E8" />
        <path transform="translate(552 717)" d="M0,-11.494865348544739 Q0,0 11.494865348544739,0 Q0,0 0,11.494865348544739 Q0,0 -11.494865348544739,0 Q0,0 0,-11.494865348544739 Z" fill="#F9F5E8" />
        <circle cx="230" cy="653" r="2.3" fill="#F9F5E8" />
        <path transform="translate(843 454)" d="M0,-12.416800533518634 Q0,0 12.416800533518634,0 Q0,0 0,12.416800533518634 Q0,0 -12.416800533518634,0 Q0,0 0,-12.416800533518634 Z" fill="#FFD23F" />
        <path transform="translate(839 441)" d="M0,-13.585391350259163 Q0,0 13.585391350259163,0 Q0,0 0,13.585391350259163 Q0,0 -13.585391350259163,0 Q0,0 0,-13.585391350259163 Z" fill="#FFD23F" />
        <path transform="translate(113 510)" d="M0,-11.991716777258723 Q0,0 11.991716777258723,0 Q0,0 0,11.991716777258723 Q0,0 -11.991716777258723,0 Q0,0 0,-11.991716777258723 Z" fill="#F9F5E8" />
        <path transform="translate(139 473)" d="M0,-11.961422070077049 Q0,0 11.961422070077049,0 Q0,0 0,11.961422070077049 Q0,0 -11.961422070077049,0 Q0,0 0,-11.961422070077049 Z" fill="#F9F5E8" />
        <path transform="translate(235 454)" d="M0,-14.849684091396018 Q0,0 14.849684091396018,0 Q0,0 0,14.849684091396018 Q0,0 -14.849684091396018,0 Q0,0 0,-14.849684091396018 Z" fill="#F9F5E8" />
        <path transform="translate(904 839)" d="M0,-11.342854731771057 Q0,0 11.342854731771057,0 Q0,0 0,11.342854731771057 Q0,0 -11.342854731771057,0 Q0,0 0,-11.342854731771057 Z" fill="#F9F5E8" />
        <circle cx="1397" cy="465" r="2.3" fill="#F9F5E8" />
        <circle cx="1092" cy="609" r="2.0" fill="#F9F5E8" />
        <circle cx="1327" cy="525" r="2.2" fill="#F9F5E8" />
        <path transform="translate(322 660)" d="M0,-14.952595272498774 Q0,0 14.952595272498774,0 Q0,0 0,14.952595272498774 Q0,0 -14.952595272498774,0 Q0,0 0,-14.952595272498774 Z" fill="#FFD23F" />
        <path transform="translate(294 643)" d="M0,-13.279464819589208 Q0,0 13.279464819589208,0 Q0,0 0,13.279464819589208 Q0,0 -13.279464819589208,0 Q0,0 0,-13.279464819589208 Z" fill="#FFD23F" />
        <path transform="translate(955 482)" d="M0,-11.214365598847465 Q0,0 11.214365598847465,0 Q0,0 0,11.214365598847465 Q0,0 -11.214365598847465,0 Q0,0 0,-11.214365598847465 Z" fill="#F9F5E8" />
        <path transform="translate(692 741)" d="M0,-9.232491391257696 Q0,0 9.232491391257696,0 Q0,0 0,9.232491391257696 Q0,0 -9.232491391257696,0 Q0,0 0,-9.232491391257696 Z" fill="#FFD23F" />
        <path transform="translate(749 568)" d="M0,-12.53004797697452 Q0,0 12.53004797697452,0 Q0,0 0,12.53004797697452 Q0,0 -12.53004797697452,0 Q0,0 0,-12.53004797697452 Z" fill="#F9F5E8" />
        <path transform="translate(1141 831)" d="M0,-10.781917541631586 Q0,0 10.781917541631586,0 Q0,0 0,10.781917541631586 Q0,0 -10.781917541631586,0 Q0,0 0,-10.781917541631586 Z" fill="#F9F5E8" />
        <path transform="translate(623 716)" d="M0,-7.193507252172424 Q0,0 7.193507252172424,0 Q0,0 0,7.193507252172424 Q0,0 -7.193507252172424,0 Q0,0 0,-7.193507252172424 Z" fill="#F9F5E8" />
      </svg>

      <svg viewBox="0 0 120 120" className="story-crescent" aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="#FFE27A" stroke="#17150F" strokeWidth="3.2" />
        <circle cx="82" cy="48" r="40" fill="#1A1E5E" />
        <path d="M82,8 A52,52 0 0 0 82,112" fill="none" stroke="#17150F" strokeWidth="0" />
      </svg>

      <div className="story-badge-wrap">
        <TimeBadge time="06:00 PM" label="DUSK" icon="sun" rotate="-2deg" />
      </div>

      <StoryWalker />

      <div className="story-content">
        <h2
          ref={headingRef}
          className="story-heading"
          aria-label="Work that speaks louder than words."
        >
          <div
            className="story-line-top story-blur-reveal"
            style={lineStyle(scrollProgress, 0, 0.55)}
          >
            <CutoutLine
              words={cutoutData[2]}
              className="cutout-story-sm"
              shadowColor="#2B3DB0"
            />
          </div>

          <div
            className="story-line-mid story-blur-reveal"
            style={lineStyle(scrollProgress, 0.15, 0.7)}
          >
            <svg
              viewBox="0 0 80 70"
              className="story-wave"
              fill="none"
              stroke="#F9F5E8"
              strokeWidth="5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M60,10 Q40,35 60,60" />
              <path d="M40,2 Q10,35 40,68" />
            </svg>
            <CutoutLine
              words={cutoutData[3]}
              className="cutout-story-sm"
              shadowColor="#E0561E"
            />
            <svg
              viewBox="0 0 80 70"
              className="story-wave story-wave--right"
              fill="none"
              stroke="#F9F5E8"
              strokeWidth="5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M60,10 Q40,35 60,60" />
              <path d="M40,2 Q10,35 40,68" />
            </svg>
          </div>

          <div
            className="story-line-louder story-blur-reveal"
            style={lineStyle(scrollProgress, 0.3, 0.85, 'rotate(-2.5deg)')}
          >
            <CutoutLine
              words={cutoutData[4]}
              className="cutout-story-lg"
              shadowColor="#2B3DB0"
            />
          </div>
        </h2>

        <div
          className="story-sub-row story-blur-reveal"
          style={lineStyle(scrollProgress, 0.45, 1)}
        >
          <div className="story-than-words">
            than words.
            <div>
              <svg
                viewBox="0 0 150 16"
                className="story-squiggle"
                fill="none"
                stroke="#FFB300"
                strokeWidth="3"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2,8 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0 q9,-9 19,0 t19,0" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
