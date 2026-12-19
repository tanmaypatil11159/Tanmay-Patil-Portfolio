import { useCallback, useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { ScrollTrigger } from './animations/gsapConfig';
import { initLenisWithGSAP } from './animations/lenisSetup';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ToastBanner } from './components/ui/ToastBanner';
import { personalInfo } from './data';
import { LenisContext } from './hooks/useLenis';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { useScrollState } from './hooks/useScrollState';
import { About } from './sections/About/About';
import { Achievements } from './sections/Achievements/Achievements';
import { Contact } from './sections/Contact/Contact';
import { Experience } from './sections/Experience/Experience';
import { Hero } from './sections/Hero/Hero';
import { Projects } from './sections/Projects/Projects';
import { Skills } from './sections/Skills/Skills';
import type { Project } from './types';

export default function App() {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const prefersReduced = usePrefersReducedMotion();
  const { progress } = useScrollState();

  // Initialize Lenis + GSAP ScrollTrigger cleanly, skipping smooth scroll when user prefers reduced motion
  useEffect(() => {
    if (prefersReduced) {
      setLenisInstance(null);
      return;
    }

    const controller = initLenisWithGSAP();
    setLenisInstance(controller.lenis);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      window.clearTimeout(refreshTimer);
      controller.destroy();
      setLenisInstance(null);
    };
  }, [prefersReduced]);

  // Clear toast timeout on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4200);
  }, []);

  const handleResumeClick = useCallback(() => {
    if (personalInfo.isResumePlaceholder) {
      setResumeModalOpen(true);
      return;
    }

    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = 'Tanmay_Patil_Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, []);

  return (
    <LenisContext.Provider value={lenisInstance}>
      {/* Ultra-subtle atmospheric grain texture */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Top reading progress line */}
      <ScrollProgress progress={progress} />

      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-lime-electric focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Skip to main content
      </a>

      <Navbar onResumeClick={handleResumeClick} />

      <main id="main-content">
        <Hero
          onResumeClick={handleResumeClick}
          onPlaceholderClick={showToast}
        />
        <About />
        <Skills />
        <Projects
          onSelectProject={setSelectedProject}
          onPlaceholderClick={showToast}
        />
        <Experience />
        <Achievements />
        <Contact onPlaceholderClick={showToast} />
      </main>

      <Footer onPlaceholderClick={showToast} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderClick={showToast}
      />

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <ToastBanner
        message={toastMessage}
        onDismiss={() => setToastMessage(null)}
      />
    </LenisContext.Provider>
  );
}
