"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./Preloader";
import AmbientGlowCanvas from "./AmbientGlowCanvas";
import CharacterStage from "./CharacterStage";
import Header from "./Header";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import CertificationsSection from "./CertificationsSection";
import EducationSection from "./EducationSection";
import ContactSection from "./ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioApp() {
  const [ready, setReady] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const handleReady = useCallback(() => {
    setReady(true);
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div id="portfolio-root" className="relative bg-[#080403] text-[#ede6df]">
      <Preloader onReady={handleReady} />
      <AmbientGlowCanvas />
      <CharacterStage />
      <Header onNavigate={navigateTo} />

      <main className="relative z-10">
        <HeroSection ready={ready} onViewWork={() => navigateTo("projects")} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
