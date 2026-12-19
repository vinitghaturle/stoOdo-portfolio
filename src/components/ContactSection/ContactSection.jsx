import TimeBadge from '../common/TimeBadge.jsx';
import PixelVinit from '../common/PixelVinit.jsx';
import Sunflower from '../common/Sunflower.jsx';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './ContactSection.css';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/' },
  { label: 'X (Twitter)', href: 'https://x.com/' },
  { label: 'YouTube', href: 'https://youtube.com/' },
  { label: 'Email', href: 'mailto:hello@stoodo.com' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-sunflower-tl">
        <Sunflower size={210} />
      </div>

      {/* <div className="contact-badge-wrap">
        <TimeBadge
          time="06:00 AM"
          label="MORNING, AGAIN"
          icon="sun"
          rotate="-2deg"
          background="#FFFDF4"
        />
      </div> */}

      <div className="contact-container">
        <div className="contact-left">
          <h2 className="contact-heading" aria-label="Let's bring your vision to life.">
            <div>
              <CutoutLine words={cutoutData[8]} className="contact-cutout" />
            </div>
            <div className="contact-heading-line">
              <CutoutLine words={cutoutData[9]} className="contact-cutout" />
            </div>
            <div className="contact-heading-line">
              <CutoutLine words={cutoutData[10]} className="contact-cutout" />
            </div>
          </h2>

          <div className="contact-dream-hint">
            tell me what you&apos;re dreaming up{' '}
            <svg
              viewBox="0 0 120 70"
              className="contact-dream-arrow"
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

          <div className="contact-characters">
            <PixelVinit width={70} height={110} />
            <div className="contact-sunflower-char">
              <Sunflower size={120} />
            </div>
          </div>
        </div>

        <form className="contact-form">
          <div aria-hidden="true" className="contact-stamp">
            <div className="contact-stamp-inner">
              <Sunflower size={54} />
            </div>
          </div>

          <svg viewBox="0 0 120 120" className="contact-postmark" fill="none" aria-hidden="true">
            <defs>
              <path id="pm" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <circle cx="60" cy="60" r="55" stroke="#2B3DB0" strokeWidth="2.5" />
            <circle cx="60" cy="60" r="33" stroke="#2B3DB0" strokeWidth="2.5" />
            <text fontFamily="Silkscreen,monospace" fontSize="11" fill="#2B3DB0" letterSpacing="1.5">
              <textPath href="#pm">NAGPUR · 06:00 AM · NAGPUR ·</textPath>
            </text>
            <path d="M60 44 L60 76 M44 60 H76" stroke="#2B3DB0" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <div className="contact-salutation">dear StoOdo,</div>

          <div className="contact-name-grid">
            <label className="contact-field-label">
              FIRST NAME
              <input type="text" name="first" className="contact-input" />
            </label>
            <label className="contact-field-label">
              LAST NAME
              <input type="text" name="last" className="contact-input" />
            </label>
          </div>

          <label className="contact-field-label">
            EMAIL
            <input type="email" name="email" className="contact-input" />
          </label>

          <label className="contact-field-label">
            PHONE
            <input type="tel" name="phone" className="contact-input" />
          </label>

          <label className="contact-field-label">
            MESSAGE
            <textarea name="message" rows={3} className="contact-textarea" />
          </label>

          <label className="contact-checkbox-label">
            <input type="checkbox" name="share" className="contact-checkbox" /> I am okay to share contact
          </label>

          <button type="button" className="contact-submit">
            SEND
          </button>
        </form>
      </div>

      <div className="contact-socials-bar">
        <nav className="contact-socials-grid" aria-label="Social links">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer noopener' : undefined}
              className="contact-social-btn"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
