import { HelmetProvider } from 'react-helmet-async'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { ProjectsSection } from './components/ProjectsSection'
import { CVSection } from './components/CVSection'
import { FooterSection } from './components/FooterSection'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { SEOHead } from './components/SEOHead'

export default function App() {
  return (
    <HelmetProvider>
      <SEOHead />
      <div className="min-h-screen overflow-x-hidden bg-dark-950">
        <ScrollProgressBar />
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceTimeline />
          <ProjectsSection />
          <CVSection />
        </main>
        <FooterSection />
      </div>
    </HelmetProvider>
  )
}
