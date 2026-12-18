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
import GrainOverlay from './components/common/GrainOverlay.jsx';

export default function App() {
  return (
    <div className="portfolio-root">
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
      <GrainOverlay />
    </div>
  );
}
