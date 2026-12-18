import HeroSection from './components/HeroSection/HeroSection.jsx';
import AboutSection from './components/AboutSection/AboutSection.jsx';
import StorySection from './components/StorySection/StorySection.jsx';
import WorkSection from './components/WorkSection/WorkSection.jsx';
import ServicesSection from './components/ServicesSection/ServicesSection.jsx';
import ContactSection from './components/ContactSection/ContactSection.jsx';
import GrainOverlay from './components/common/GrainOverlay.jsx';

export default function App() {
  return (
    <div className="portfolio-root">
      <HeroSection />
      <AboutSection />
      <StorySection />
      <WorkSection />
      <ServicesSection />
      <ContactSection />
      <GrainOverlay />
    </div>
  );
}
