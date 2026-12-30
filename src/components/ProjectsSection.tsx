"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

function TiltProjectCard({ project }: { project: ProjectItem }) {
  const cardRef = useRef<HTMLElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) translateY(0px)";
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ transition: "transform 0.22s ease, border-color 0.25s ease" }}
      className="glass-surface snap-start shrink-0 w-[84vw] sm:w-[370px] lg:w-[400px] rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#b3202c]/55"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-[#ede6df]/65">
          <span className="font-mono tracking-widest">{project.index}</span>
          <span>{project.liveDemoUrl ? "Live Demo Available" : "Project Build"}</span>
        </div>

        <div className="rounded-2xl border border-[#ede6df]/12 bg-black/40 p-4">
          <ProjectVisual type={project.visual} />
        </div>

        <div className="space-y-2">
          <h3 className="text-xl sm:text-[22px] font-semibold leading-snug text-[#ede6df]">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#ede6df]/72">
            {project.description}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#ede6df]/16 bg-black/30 px-2.5 py-1 text-[11px] text-[#ede6df]/80"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#ede6df]/14 text-xs sm:text-sm">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#ede6df] hover:text-[#b3202c] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>View code</span>
            </a>
          ) : (
            <span className="text-[#ede6df]/45 text-xs">GitHub link coming soon</span>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#b3202c] hover:text-[#ede6df] transition-colors"
            >
              <span>Live demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getScrollAmount = () => {
        const overflow = track.scrollWidth - window.innerWidth + 128;
        return overflow > 0 ? -overflow : 0;
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(900, Math.abs(getScrollAmount()) + 300)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 min-h-screen py-24 md:py-0 md:h-screen flex flex-col justify-center overflow-hidden"
    >
      <div className="px-6 sm:px-10 lg:px-16 mb-8 sm:mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
            03 · Selected Work
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.98]">
            Featured
            <br />
            <span className="font-serif-accent">projects reel</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#ede6df]/65">
          {PROJECTS.length} projects · hover any card to tilt
        </p>
      </div>

      {/* Pinned horizontal track on desktop; smooth swipe scroll on mobile */}
      <div className="w-full overflow-x-auto md:overflow-visible px-6 sm:px-10 lg:px-16 pb-4">
        <div
          ref={trackRef}
          className="flex gap-6 sm:gap-7 w-max snap-x snap-mandatory md:snap-none pr-10"
        >
          {PROJECTS.map((project) => (
            <TiltProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
