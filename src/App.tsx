import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EditorialMarquee } from './components/EditorialMarquee';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#F4F4F5] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0A0A0C]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <EditorialMarquee />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <JourneySection />
          <AchievementsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
