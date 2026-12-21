import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CutoutLine from '../common/CutoutLine.jsx';
import cutoutData from '../common/cutoutData.json';
import './WorkSection.css';

// Edit BRANDS with your logo image URLs and display names
const BRANDS = [
  { name: 'Mazi Amravati', logoUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/l2.webp', href: '', rotate: '-2deg' },
  { name: 'GDGoC GHRCE', logoUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/l3.webp', href: '', rotate: '1.5deg' },
  { name: 'GHRCE', logoUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/l1.webp', href: '', rotate: '-1deg' },
  // { name: 'BRAND FOUR', logoUrl: '', href: '', rotate: '2deg' },
];

const PROJECTS = [
  {
    num: '01',
    frame: 'FRAME 01',
    code: '1A',
    title: '[REEL TITLE]',
    category: '[REEL · 9:16]',
    aspect: '9/16',
    mediaUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/v1.mp4',
  },
  {
    num: '02',
    frame: 'FRAME 02',
    code: '2A',
    title: '[PROJECT TITLE]',
    category: '[LONG FORM]',
    aspect: '16/9',
    mediaUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/v2.mp4',
  },
  {
    num: '03',
    frame: 'FRAME 03',
    code: '3A',
    title: '[REEL TITLE]',
    category: '[REEL · 9:16]',
    aspect: '9/16',
    mediaUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/v3.mp4',
  },
  {
    num: '04',
    frame: 'FRAME 04',
    code: '4A',
    title: '[PROJECT TITLE]',
    category: '[LONG FORM]',
    aspect: '16/9',
    mediaUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/v4.mp4',
  },
  {
    num: '05',
    frame: 'FRAME 05',
    code: '5A',
    title: '[REEL TITLE]',
    category: '[REEL · 9:16]',
    aspect: '9/16',
    mediaUrl: 'https://assets-stoodo.campuszoneghrce.workers.dev/v5.mp4',
  },
];

const AUTO_ADVANCE_MS = 2000;

function isVideoUrl(url = '') {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

function getInstagramEmbedUrl(url = '') {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/i);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed/` : null;
}

function getSignedOffset(index, activeIndex, total) {
  let offset = index - activeIndex;
  const half = Math.floor(total / 2);
  if (offset > half) offset -= total;
  if (offset < -half) offset += total;
  return offset;
}

function getCardSlotStyle(offset) {
  if (offset === 0) {
    return {
      transform: 'translateX(0) scale(1)',
      zIndex: 30,
      opacity: 1,
      filter: 'brightness(1)',
    };
  }
  if (offset === -1 || offset === 1) {
    const dir = offset;
    return {
      transform: `translateX(calc(var(--stack-offset-1) * ${dir})) scale(0.84)`,
      zIndex: 20,
      opacity: 0.72,
      filter: 'brightness(0.65)',
    };
  }
  if (offset === -2 || offset === 2) {
    const dir = offset > 0 ? 1 : -1;
    return {
      transform: `translateX(calc(var(--stack-offset-2) * ${dir})) scale(0.68)`,
      zIndex: 10,
      opacity: 0.42,
      filter: 'brightness(0.45)',
    };
  }
  const dir = offset > 0 ? 1 : -1;
  return {
    transform: `translateX(calc(var(--stack-offset-2) * ${dir})) scale(0.55)`,
    zIndex: 0,
    opacity: 0,
    filter: 'brightness(0.35)',
    pointerEvents: 'none',
  };
}

export default function WorkSection() {
  const total = PROJECTS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const videoRefs = useRef([]);
  const modalVideoRef = useRef(null);

  // Auto-rotate right-to-left every 2 seconds; resets whenever activeIndex changes
  useEffect(() => {
    if (modalProject) return undefined;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, total, modalProject]);

  // Play only the center front card (offset 0) from currentTime = 0; pause all others
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex && !modalProject) {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore if metadata is not yet loaded
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIndex, modalProject]);

  // Modal keyboard & scroll-lock handling
  useEffect(() => {
    if (!modalProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const video = modalVideoRef.current;
    if (video) {
      video.muted = false;
      video.play().catch(() => {});
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalProject]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  return (
    <section id="work" className="work-section">
      <div className="work-container">
        <div className="work-trusted-title">trusted by</div>

        <div className="work-brands">
          {BRANDS.map((brand) => {
            const boxContent = brand.logoUrl ? (
              <img
                src={brand.logoUrl}
                alt={brand.name}
                className="work-brand-img"
                loading="lazy"
              />
            ) : (
              brand.name
            );
            const boxClass = `work-brand-box${brand.logoUrl ? ' work-brand-box--has-logo' : ''}`;

            return (
              <div
                key={brand.name}
                className="work-brand-item"
                style={{ transform: `rotate(${brand.rotate})` }}
              >
                {brand.href ? (
                  <a
                    href={brand.href}
                    target="_blank"
                    rel="noreferrer"
                    className={boxClass}
                  >
                    {boxContent}
                  </a>
                ) : (
                  <div className={boxClass}>{boxContent}</div>
                )}
                <div className="work-brand-label">{brand.name}</div>
              </div>
            );
          })}
        </div>

        <div className="work-header-row">
          <h2 className="work-heading" aria-label="Selected projects">
            <CutoutLine
              words={cutoutData[5]}
              className="cutout-work"
              shadowColor="#2B3DB0"
            />
          </h2>
          <div className="work-controls">
            <span className="work-counter">{counterText}</span>
            <button
              type="button"
              aria-label="Previous project"
              className="work-nav-btn work-nav-btn--prev"
              onClick={handlePrev}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 5 L8 12 L15 19" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next project"
              className="work-nav-btn work-nav-btn--next"
              onClick={handleNext}
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 5 L16 12 L9 19" />
              </svg>
            </button>
          </div>
        </div>

        <div className="work-stack-stage" role="region" aria-label="Featured project reels">
          <div className="work-stack-track">
            {PROJECTS.map((project, index) => {
              const offset = getSignedOffset(index, activeIndex, total);
              const isFront = offset === 0;
              const slotStyle = getCardSlotStyle(offset);
              const isVideo = isVideoUrl(project.mediaUrl);
              const igEmbed = !isVideo ? getInstagramEmbedUrl(project.mediaUrl) : null;

              return (
                <div
                  key={project.num}
                  role="button"
                  tabIndex={Math.abs(offset) <= 2 ? 0 : -1}
                  aria-label={`${project.category} — ${project.title}`}
                  aria-current={isFront ? 'true' : undefined}
                  className={`work-stack-card${isFront ? ' work-stack-card--front' : ''}`}
                  style={slotStyle}
                  onClick={() => {
                    if (!isFront) {
                      setActiveIndex(index);
                    } else if (isVideo) {
                      setModalProject(project);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (!isFront) {
                        setActiveIndex(index);
                      } else if (isVideo) {
                        setModalProject(project);
                      }
                    }
                  }}
                >
                  {isVideo ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      src={project.mediaUrl}
                      crossOrigin="anonymous"
                      className="work-stack-media"
                      muted
                      loop
                      playsInline
                      preload="auto"
                    />
                  ) : igEmbed ? (
                    <iframe
                      src={igEmbed}
                      title={project.title}
                      className="work-stack-media"
                      style={{ border: 'none' }}
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    />
                  ) : (
                    <img
                      src={project.mediaUrl}
                      alt={project.title}
                      className="work-stack-media"
                      draggable={false}
                    />
                  )}
                  <div className="work-stack-scrim" aria-hidden="true" />
                  <span className="work-stack-category">{project.category}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {modalProject &&
        createPortal(
          <div
            className="work-modal-backdrop"
            onClick={() => setModalProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={modalProject.title}
          >
            <div
              className={`work-modal ${
                modalProject.aspect === '9/16'
                  ? 'work-modal--portrait'
                  : 'work-modal--landscape'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="work-modal-header">
                <div className="work-modal-meta">
                  <span className="work-modal-frame">{modalProject.frame}</span>
                  <span className="work-modal-title">{modalProject.title}</span>
                </div>
                <button
                  type="button"
                  className="work-modal-close"
                  aria-label="Close video modal"
                  onClick={() => setModalProject(null)}
                >
                  ×
                </button>
              </div>
              <div className="work-modal-body">
                <video
                  ref={modalVideoRef}
                  src={modalProject.mediaUrl}
                  crossOrigin="anonymous"
                  className="work-modal-video"
                  autoPlay
                  controls
                  playsInline
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
