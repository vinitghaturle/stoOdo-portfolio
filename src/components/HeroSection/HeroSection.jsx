import TimeBadge from '../common/TimeBadge.jsx';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <h1 className="hero-title">
        <img
          src="./assets/e30d10c44bcd70d9e18c1edcf2220947.png"
          alt="PORTFOLIO — hand-cut lettering with a pixel-art portrait"
          className="hero-image"
        />
      </h1>

      <div className="hero-badge-wrap">
        <TimeBadge time="06:00 AM" label="SUNRISE" icon="sun" rotate="-3deg" />
      </div>

      <div className="hero-scroll-hint">
        <span>scroll, the day begins</span>
        <svg
          viewBox="0 0 120 70"
          className="hero-scroll-arrow"
          fill="none"
          stroke="#5B3A14"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6,56 C30,10 80,8 108,30" />
          <path d="M96,16 L110,31 L92,38" />
        </svg>
      </div>
    </section>
  );
}
