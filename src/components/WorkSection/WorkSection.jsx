import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import TimeBadge from '../common/TimeBadge.jsx';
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

// Edit PROJECTS: set aspect to '16/9' or '9/16' (or omit/use 'auto' to auto-detect from mediaUrl)
const INITIAL_PROJECTS = [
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

const CARD_GAP = 30;
const CARD_WIDTH_16_9 = 560;
const CARD_WIDTH_9_16 = 199;

function isVideoUrl(url = '') {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

function getInstagramEmbedUrl(url = '') {
  const match = url.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/i);
  return match ? `https://www.instagram.com/reel/${match[1]}/embed/` : null;
}

export default function WorkSection() {
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const total = projects.length;
  const [trackIndex, setTrackIndex] = useState(total);
  const [skipTransition, setSkipTransition] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const stripRef = useRef(null);
  const trackRef = useRef(null);
  const dragStartRef = useRef({ x: 0, time: 0, pointerId: null, captured: false });
  const modalVideoRef = useRef(null);

  const loopProjects = useMemo(
    () => [...projects, ...projects, ...projects],
    [projects]
  );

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

  const cardOffsets = useMemo(() => {
    const offsets = [0];
    for (let i = 0; i < loopProjects.length - 1; i += 1) {
      const w = loopProjects[i].aspect === '9/16' ? CARD_WIDTH_9_16 : CARD_WIDTH_16_9;
      offsets.push(offsets[i] + w + CARD_GAP);
    }
    return offsets;
  }, [loopProjects]);

  const loopWidth = cardOffsets[total] || 1;

  const normalizeTrackIndex = (idx) => {
    if (idx >= total && idx < total * 2) return;
    const normalized = (((idx % total) + total) % total) + total;
    const el = trackRef.current;
    if (el) {
      el.style.transition = 'none';
      el.style.transform = `translateX(${-cardOffsets[normalized]}px)`;
      void el.offsetHeight;
      el.style.transition = '';
    }
    setSkipTransition(true);
    setTrackIndex(normalized);
    requestAnimationFrame(() => {
      setSkipTransition(false);
    });
  };

  const isMobileViewport = () =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

  const scrollMobileBy = (delta) => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track) return;
    const cards = Array.from(track.children).slice(0, total);
    if (!cards.length) return;
    const baseOffset = cards[0].offsetLeft;
    const nextIdx = ((mobileActiveIndex + delta) % total + total) % total;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({
      left: cards[nextIdx].offsetLeft - baseOffset,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
    setMobileActiveIndex(nextIdx);
  };

  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track) return undefined;

    const onScroll = () => {
      if (!isMobileViewport()) return;
      const cards = Array.from(track.children).slice(0, total);
      if (!cards.length) return;
      const baseOffset = cards[0].offsetLeft;
      let nearest = 0;
      let minDist = Infinity;
      for (let i = 0; i < cards.length; i += 1) {
        const dist = Math.abs(cards[i].offsetLeft - baseOffset - strip.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          nearest = i;
        }
      }
      setMobileActiveIndex(nearest);
    };

    strip.addEventListener('scroll', onScroll, { passive: true });
    return () => strip.removeEventListener('scroll', onScroll);
  }, [total]);

  const handlePrev = () => {
    if (isMobileViewport()) {
      scrollMobileBy(-1);
      return;
    }
    setSkipTransition(false);
    setTrackIndex((prev) => {
      const next = prev - 1;
      return next < 0 ? total - 1 : next;
    });
  };

  const handleNext = () => {
    if (isMobileViewport()) {
      scrollMobileBy(1);
      return;
    }
    setSkipTransition(false);
    setTrackIndex((prev) => {
      const next = prev + 1;
      return next >= loopProjects.length ? total : next;
    });
  };

  const handleMediaAspect = (index, width, height) => {
    if (!width || !height) return;
    const detected = height > width ? '9/16' : '16/9';
    setProjects((prev) =>
      prev.map((item, i) =>
        i === index && (!item.aspect || item.aspect === 'auto')
          ? { ...item, aspect: detected }
          : item
      )
    );
  };

  const onPointerDown = (e) => {
    if (isMobileViewport()) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartRef.current = {
      x: e.clientX,
      time: performance.now(),
      pointerId: e.pointerId,
      captured: false,
    };
    setIsDragging(true);
    setDragOffset(0);
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    if (!dragStartRef.current.captured && Math.abs(dx) > 5) {
      e.currentTarget.setPointerCapture?.(dragStartRef.current.pointerId);
      dragStartRef.current.captured = true;
    }
    if (dragStartRef.current.captured) {
      let wrappedDx = dx;
      if (wrappedDx < -loopWidth) {
        wrappedDx = ((wrappedDx % loopWidth) + loopWidth) % loopWidth - loopWidth;
      } else if (wrappedDx > loopWidth) {
        wrappedDx = wrappedDx % loopWidth;
      }
      setDragOffset(wrappedDx);
    }
  };

  const finishDrag = (e) => {
    if (!isDragging) return;
    if (dragStartRef.current.captured && dragStartRef.current.pointerId !== null) {
      e.currentTarget.releasePointerCapture?.(dragStartRef.current.pointerId);
    }
    const elapsed = Math.max(performance.now() - dragStartRef.current.time, 1);
    const velocity = dragOffset / elapsed;
    const currentX = cardOffsets[trackIndex] - dragOffset;

    let nextIndex = trackIndex;
    if (Math.abs(dragOffset) > 120) {
      let bestDist = Infinity;
      for (let i = 0; i < cardOffsets.length; i += 1) {
        const dist = Math.abs(cardOffsets[i] - currentX);
        if (dist < bestDist) {
          bestDist = dist;
          nextIndex = i;
        }
      }
    } else if (dragOffset < -60 || velocity < -0.35) {
      nextIndex = Math.min(loopProjects.length - 1, trackIndex + 1);
    } else if (dragOffset > 60 || velocity > 0.35) {
      nextIndex = Math.max(0, trackIndex - 1);
    }

    setSkipTransition(false);
    setTrackIndex(nextIndex);
    setIsDragging(false);
    setDragOffset(0);
  };

  const activeIndex = isMobileViewport() ? mobileActiveIndex : ((trackIndex % total) + total) % total;
  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const translateX = -cardOffsets[trackIndex] + dragOffset;

  return (
    <section id="work" className="work-section">
      <div className="work-container">
        {/* <div className="work-badge-row">
          <TimeBadge time="12:00 AM" label="MIDNIGHT" icon="moon" rotate="1.5deg" />
        </div> */}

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
              '[ LOGO ]'
            );

            const boxClass = brand.logoUrl
              ? 'work-brand-box work-brand-box--has-logo'
              : 'work-brand-box';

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

        <div className="work-filmstrip-wrap">
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="work-red-string"
            fill="none"
            stroke="#E0452F"
            strokeWidth="3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M-10,34 Q200,70 400,40 T820,44 T1250,36 T1460,46" />
          </svg>

          <div
            ref={stripRef}
            className={`work-cards${isDragging ? ' work-cards--dragging' : ''}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div
              ref={trackRef}
              className={`work-cards-track${
                isDragging || skipTransition ? ' work-cards-track--dragging' : ''
              }`}
              style={{ transform: `translateX(${translateX}px)` }}
              onTransitionEnd={(e) => {
                if (e.target === e.currentTarget) {
                  normalizeTrackIndex(trackIndex);
                }
              }}
            >
              {loopProjects.map((project, index) => {
                const isPortrait = project.aspect === '9/16';
                const baseIndex = index % total;
                return (
                  <div
                    key={`${project.num}-${index}`}
                    className={`work-card ${isPortrait ? 'work-card--portrait' : 'work-card--landscape'}`}
                  >
                    <div className="work-pin" />
                    <div className="work-film-frame">
                      <div className="work-film-perfs" />
                      <div className="work-thumb-wrap">
                        <div
                          data-picture-slot=""
                          className={`work-thumb-slot ${isPortrait ? 'work-thumb-slot--portrait' : 'work-thumb-slot--landscape'}`}
                          onDoubleClick={() => {
                            if (isVideoUrl(project.mediaUrl)) {
                              setModalProject(project);
                            }
                          }}
                        >
                          {project.mediaUrl ? (
                            isVideoUrl(project.mediaUrl) ? (
                              <video
                                src={project.mediaUrl}
                                crossOrigin="anonymous"
                                className="work-thumb-media work-thumb-media--interactive"
                                title="Double-click to open in player"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                                onDoubleClick={() => setModalProject(project)}
                                onLoadedMetadata={(e) =>
                                  handleMediaAspect(
                                    baseIndex,
                                    e.currentTarget.videoWidth,
                                    e.currentTarget.videoHeight
                                  )
                                }
                              />
                            ) : getInstagramEmbedUrl(project.mediaUrl) ? (
                              <iframe
                                src={getInstagramEmbedUrl(project.mediaUrl)}
                                title={project.title}
                                className="work-thumb-media"
                                style={{ border: 'none' }}
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                              />
                            ) : (
                              <img
                                src={project.mediaUrl}
                                alt={project.title}
                                className="work-thumb-media"
                                draggable={false}
                                onLoad={(e) =>
                                  handleMediaAspect(
                                    baseIndex,
                                    e.currentTarget.naturalWidth,
                                    e.currentTarget.naturalHeight
                                  )
                                }
                              />
                            )
                          ) : (
                            `DROP ${isPortrait ? '9:16 REEL' : '16:9'} MEDIA`
                          )}
                        </div>
                      </div>
                      <div className="work-film-meta">
                        <span>{project.frame}</span>
                        <span>{project.code}</span>
                      </div>
                      <div className="work-film-perfs" />
                    </div>
                    <div className="work-project-title">{project.title}</div>
                    <div className="work-project-category">
                      {project.num} — {project.category}
                    </div>
                  </div>
                );
              })}
            </div>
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
