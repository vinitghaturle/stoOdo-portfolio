import { useCallback, useEffect, useRef, useState } from 'react';
import Preloader from './components/Preloader/Preloader.jsx';
import PortfolioNavbar from './components/Navbar/PortfolioNavbar.jsx';
import CustomCursor from './components/CustomCursor/CustomCursor.jsx';
import HeroSection from './components/HeroSection/HeroSection.jsx';
import HeroSvg from './components/transitions/HeroSvg.jsx';
import AboutSection from './components/AboutSection/AboutSection.jsx';
import AboutSvg from './components/transitions/AboutSvg.jsx';
import StorySection from './components/StorySection/StorySection.jsx';
import StorySvg from './components/transitions/StorySvg.jsx';
import WorkSection from './components/WorkSection/WorkSection.jsx';
import WorkSvg from './components/transitions/WorkSvg.jsx';
import ServicesSection from './components/ServicesSection/ServicesSection.jsx';
import ServicesSvg from './components/transitions/ServicesSvg.jsx';
import ContactSection from './components/ContactSection/ContactSection.jsx';
import FooterSection from './components/FooterSection/FooterSection.jsx';
import GrainOverlay from './components/common/GrainOverlay.jsx';

const DESIGN_WIDTH = 1440;
const DESKTOP_BREAKPOINT = 768;

export default function App() {
  const canvasRef = useRef(null);
  const [preloaderPhase, setPreloaderPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'loading';
  });
  const [layout, setLayout] = useState(() => {
    const isDesktop =
      typeof window !== 'undefined' && window.innerWidth >= DESKTOP_BREAKPOINT;
    return {
      isDesktop,
      scale: isDesktop ? window.innerWidth / DESIGN_WIDTH : 1,
      canvasHeight: 0,
    };
  });

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      const isDesktop = width >= DESKTOP_BREAKPOINT;
      const scale = isDesktop ? width / DESIGN_WIDTH : 1;
      const canvasHeight = canvasRef.current ? canvasRef.current.offsetHeight : 0;
      setLayout({ isDesktop, scale, canvasHeight });
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);

    let observer;
    if (typeof ResizeObserver !== 'undefined' && canvasRef.current) {
      observer = new ResizeObserver(updateLayout);
      observer.observe(canvasRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateLayout);
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (preloaderPhase === 'done') {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return undefined;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [preloaderPhase]);

  const handlePreloaderPhase = useCallback((nextPhase) => {
    setPreloaderPhase(nextPhase);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderPhase('done');
  }, []);

  const wrapperStyle =
    layout.isDesktop && layout.canvasHeight > 0
      ? { height: `${layout.canvasHeight * layout.scale}px`, overflow: 'hidden' }
      : { height: 'auto' };

  const siteVisibilityStyle =
    preloaderPhase === 'loading'
      ? { visibility: 'hidden', opacity: 0 }
      : { visibility: 'visible', opacity: 1, transition: 'opacity 0.6s ease' };

  const canvasStyle = layout.isDesktop
    ? {
        width: `${DESIGN_WIDTH}px`,
        transform: `scale(${layout.scale})`,
        transformOrigin: 'top left',
      }
    : {
        width: '100%',
        transform: 'none',
      };

  return (
    <>
      <CustomCursor />
      {preloaderPhase !== 'done' && (
        <Preloader
          onPhaseChange={handlePreloaderPhase}
          onComplete={handlePreloaderComplete}
        />
      )}
      {preloaderPhase !== 'loading' && <PortfolioNavbar />}
      <div
        className="portfolio-viewport"
        style={{ ...wrapperStyle, ...siteVisibilityStyle }}
        aria-hidden={preloaderPhase === 'loading'}
      >
        <div
          ref={canvasRef}
          className="portfolio-root portfolio-canvas"
          style={canvasStyle}
        >
          <HeroSection />
          <HeroSvg />
          <AboutSection />
          <AboutSvg />
          <StorySection />
          <StorySvg />
          <WorkSection />
          <WorkSvg />
          <ServicesSection />
          <ServicesSvg />
          <ContactSection />
          <FooterSection />
          <GrainOverlay />
        </div>
      </div>
    </>
  );
}
