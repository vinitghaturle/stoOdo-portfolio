import TimeBadge from '../common/TimeBadge.jsx';
import PixelVinit from '../common/PixelVinit.jsx';
import Sunflower from '../common/Sunflower.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './AboutSection.css';

const TAGS = [
  { label: 'NAGPUR, INDIA', rotate: '-2deg' },
  { label: 'B.TECH DATA SCIENCE · 2028', rotate: '1.5deg' },
  { label: 'OPEN TO SDE INTERNSHIPS', rotate: '-1deg' },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-sun-decor">
        <svg viewBox="-110 -110 220 220" className="about-sun-svg" aria-hidden="true">
          <line x1="66.0" y1="1.0" x2="100.3" y2="1.5" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="60.0" y1="27.4" x2="95.3" y2="43.5" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="45.3" y1="48.0" x2="71.6" y2="75.8" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="28.7" y1="59.5" x2="40.9" y2="84.9" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-3.5" y1="65.9" x2="-5.2" y2="98.1" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-28.2" y1="59.7" x2="-36.9" y2="78.2" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-46.5" y1="46.8" x2="-63.0" y2="63.5" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-61.1" y1="24.9" x2="-89.5" y2="36.5" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-65.9" y1="3.9" x2="-88.6" y2="5.2" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-61.6" y1="-23.6" x2="-97.3" y2="-37.3" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-45.2" y1="-48.1" x2="-59.9" y2="-63.8" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="-23.1" y1="-61.8" x2="-30.4" y2="-81.6" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="0.9" y1="-66.0" x2="1.2" y2="-86.8" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="21.6" y1="-62.4" x2="33.7" y2="-97.5" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="45.0" y1="-48.3" x2="60.5" y2="-64.9" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <line x1="62.3" y1="-21.7" x2="97.5" y2="-33.9" stroke="#FFB300" strokeWidth="7" strokeLinecap="round" />
          <circle r="54" fill="#FFD23F" stroke="#17150F" strokeWidth="3.4" />
        </svg>
      </div>

      <div className="about-badge-wrap">
        <TimeBadge time="12:00 PM" label="HIGH NOON" icon="sun" rotate="2deg" />
      </div>

      <div className="about-sunflower-lg">
        <Sunflower variant={0} size={260} />
      </div>

      <div className="about-sunflower-sm">
        <Sunflower variant={1} size={120} />
      </div>

      <div className="about-container">
        <div className="about-photos">
          <div className="about-polaroid-main">
            <div aria-hidden="true" className="about-tape about-tape--tl" />
            <div aria-hidden="true" className="about-tape about-tape--tr" />
            <div data-picture-slot="" className="about-photo-slot">
              YOUR PHOTO
            </div>
            <div className="about-polaroid-caption">me, mid-build</div>
          </div>

          <div className="about-polaroid-pixel">
            <div aria-hidden="true" className="about-tape about-tape--top" />
            <div className="about-pixel-frame">
              <PixelVinit width={70} height={110} />
            </div>
            <div className="about-pixel-caption">pixel me</div>
          </div>
        </div>

        <div className="about-content">
          <div className="about-heading">
            <CutoutLine words={cutoutData[0]} fontSize="clamp(56px, 7vw, 100px)" />
            <br />
            <CutoutLine words={cutoutData[1]} fontSize="clamp(56px, 7vw, 100px)" />
          </div>

          <div className="about-formal-name">
            (Vinit G. Ghaturle, if we&apos;re being formal)
          </div>

          <p className="about-bio">
            I&apos;m a Data Science student at GHRCE in Nagpur who builds for the web and
            keeps one foot in pixel art. I organize GDGoC GHRCE, lead tech for Nexus
            GHRCE, and I&apos;m looking for SDE internships where I can ship real things.
          </p>

          <div className="about-tags">
            {TAGS.map((tag) => (
              <div
                key={tag.label}
                className="about-tag"
                style={{ transform: `rotate(${tag.rotate})` }}
              >
                <span aria-hidden="true" className="about-tag-hole" />
                {tag.label}
              </div>
            ))}
          </div>

          <a href="#work" className="about-cta">
            see the work{' '}
            <svg
              viewBox="0 0 120 70"
              className="about-cta-arrow"
              fill="none"
              stroke="#2B3DB0"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6,56 C30,10 80,8 108,30" />
              <path d="M96,16 L110,31 L92,38" />
            </svg>
          </a>
        </div>
      </div>

      <svg
        viewBox="0 0 1440 46"
        preserveAspectRatio="none"
        className="about-torn-edge"
        aria-hidden="true"
      >
        <path
          d="M0,46 L0,22.6 L45,22.2 L65,18.6 L95,17.8 L116,13.8 L147,14.1 L178,11.8 L198,20.0 L228,17.6 L266,15.8 L286,20.9 L320,19.4 L356,23.1 L384,20.6 L412,18.3 L449,15.3 L469,17.2 L507,18.6 L538,19.2 L561,13.6 L588,21.3 L611,12.9 L632,11.9 L658,18.4 L699,15.4 L727,14.9 L754,20.8 L787,14.6 L808,20.9 L846,21.4 L871,18.0 L914,18.6 L959,13.5 L1004,12.2 L1034,11.8 L1074,19.7 L1120,21.1 L1164,17.9 L1210,20.5 L1238,23.2 L1266,13.8 L1286,17.1 L1310,22.7 L1354,14.1 L1375,17.8 L1398,18.0 L1439,14.5 L1469,22.3 L1480,46 Z"
          fill="#FBEFC4"
        />
        <path
          d="M0,46 L0,25.7 L26,20.6 L62,22.4 L88,24.3 L124,30.2 L154,30.2 L200,22.7 L220,21.9 L262,26.3 L306,30.0 L342,25.7 L362,20.5 L402,27.0 L442,26.0 L479,26.7 L522,21.4 L553,23.4 L595,29.1 L620,21.1 L645,23.4 L684,24.4 L723,23.3 L756,22.2 L792,25.4 L834,29.8 L867,21.0 L911,29.7 L942,25.2 L986,22.8 L1011,27.3 L1048,27.2 L1089,25.4 L1119,22.6 L1143,24.0 L1173,27.7 L1209,25.4 L1237,26.6 L1266,28.3 L1302,27.2 L1330,25.5 L1369,29.9 L1401,23.5 L1439,21.5 L1466,20.6 L1480,46 Z"
          fill="#F7C25B"
        />
      </svg>
    </section>
  );
}
