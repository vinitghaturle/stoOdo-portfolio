import TimeBadge from '../common/TimeBadge.jsx';
import PixelVinit from '../common/PixelVinit.jsx';
import Sunflower from '../common/Sunflower.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import ScrambledText from '../ui/ScrambledText.jsx';
import cutoutData from '../common/cutoutData.json';
import './AboutSection.css';

const TAGS = [
  { label: 'NAGPUR, INDIA', rotate: '-2deg' },
  { label: 'B.TECH DATA SCIENCE · 2028', rotate: '1.5deg' },
  { label: 'Freelance Video Editor', rotate: '-1deg' },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-sun-decor">
        {/* <svg viewBox="-110 -110 220 220" className="about-sun-svg" aria-hidden="true">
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
        </svg> */}
      </div>

      {/* <div className="about-badge-wrap">
        <TimeBadge time="12:00 PM" label="HIGH NOON" icon="sun" rotate="2deg" />
      </div> */}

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
              <img
                src="https://assets-stoodo.campuszoneghrce.workers.dev/me.JPEG"
                alt="Vinit, mid-build"
                className="about-photo-img"
              />
            </div>
            <div className="about-polaroid-caption">Me, being aesthetic</div>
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
            <CutoutLine words={cutoutData[0]} className="cutout-about" />
            <br />
            <CutoutLine words={cutoutData[1]} className="cutout-about" />
          </div>

          <div className="about-formal-name">
            (Devanshu Sarode, if we&apos;re being formal)
          </div>

          <ScrambledText
            className="about-bio"
            radius={30}
            duration={1.2}
            speed={0.5}
            scrambleChars=".:"
          >
            Video Editor &amp; Creative Technologist | B.Tech Data Science @ GHRCE Nagpur. Blending sharp editing, motion, and aesthetics to tell stories that stick. Organizer at GDGoC GHRCE. Available for freelance editing and creative collaborations.
          </ScrambledText>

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
    </section>
  );
}
