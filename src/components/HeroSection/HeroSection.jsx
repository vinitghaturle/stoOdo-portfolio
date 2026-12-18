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
       {/* hero srction */}
      <svg
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="hero-torn-edge"
        aria-hidden="true"
      >
        <path
          d="M0,44 L0,16.1 L34,21.8 L65,16.8 L99,12.9 L131,18.3 L172,11.8 L198,11.8 L239,19.0 L258,22.5 L303,18.6 L338,12.6 L357,17.1 L376,13.0 L401,11.1 L432,16.0 L474,16.9 L510,16.7 L546,16.2 L572,22.7 L618,20.8 L656,14.5 L680,14.2 L700,19.9 L729,20.9 L758,22.2 L800,10.7 L824,21.6 L855,22.5 L884,11.6 L920,20.1 L945,11.8 L972,22.3 L1012,12.1 L1037,11.9 L1056,20.3 L1079,17.4 L1110,13.0 L1148,12.3 L1184,12.1 L1214,13.3 L1240,22.4 L1280,14.4 L1323,13.2 L1352,21.0 L1388,11.9 L1434,13.3 L1459,20.0 L1480,44 Z"
          fill="#F9F5E8"
        />
        <path
          d="M0,44 L0,21.0 L37,22.5 L60,24.1 L92,24.0 L123,21.8 L148,26.1 L175,25.9 L215,27.9 L259,21.5 L284,26.5 L318,21.2 L355,27.9 L397,21.4 L423,19.3 L468,21.4 L507,24.6 L541,24.5 L582,25.2 L609,20.3 L640,28.4 L662,26.0 L698,20.8 L722,26.1 L752,23.3 L783,20.2 L821,25.1 L854,22.6 L895,27.4 L928,20.1 L950,20.7 L970,25.7 L1004,21.2 L1047,25.5 L1087,27.4 L1124,24.5 L1170,20.5 L1207,28.0 L1239,27.4 L1262,23.4 L1287,23.2 L1325,20.6 L1352,27.7 L1379,20.5 L1425,24.6 L1443,24.9 L1465,20.8 L1480,44 Z"
          fill="#F0D98F"
        />
      </svg>
    </section>
  );
}
