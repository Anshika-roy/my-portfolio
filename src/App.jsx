import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ForestDepthTrail } from './components/layout/ForestDepthTrail';
import { ForestCanvas3D } from './components/scene/ForestCanvas3D';
import { FireflyCanvas } from './components/atmosphere/FireflyCanvas';
import { AmbientAudioToggle } from './components/atmosphere/AmbientAudioToggle';
import { AtmosphereMoodOrb } from './components/atmosphere/AtmosphereMoodOrb';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { OpenSourceSection } from './components/sections/OpenSourceSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';

/**
 * Root application shell assembling the Enchanted Garden portfolio sections.
 */
export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ForestCanvas3D />

      {/* 2D overlay handles subtle cursor glow & trail while ambient fireflies live in 3D */}
      <FireflyCanvas desktopCount={0} mobileCount={0} />

      <Navbar />
      <ForestDepthTrail />
      <div className="atmosphere-dock">
        <AtmosphereMoodOrb />
        <AmbientAudioToggle />
      </div>

      <main id="main-content" className="garden-main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <OpenSourceSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
