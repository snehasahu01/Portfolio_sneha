"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, Compass } from "lucide-react";
import { EDUCATION_JOURNEY } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;

    const ctx = gsap.context(() => {
      const length = path.getTotalLength();
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "center 45%",
          scrub: 0.7,
        },
      });

      gsap.fromTo(
        section.querySelectorAll(".edu-pin"),
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.2,
          duration: 0.6,
          ease: "back.out(1.8)",
          scrollTrigger: {
            trigger: section,
            start: "top 68%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative z-10 min-h-[100vh] px-6 sm:px-10 lg:px-16 py-28 flex flex-col justify-center gap-10"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
          05 · Education
        </p>
        <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.98]">
          Academic
          <br />
          <span className="font-serif-accent">journey path</span>
        </h2>
      </div>

      {/* Curved map path with glowing pins */}
      <div className="relative max-w-5xl space-y-6">
        <svg
          viewBox="0 0 900 180"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M 24 140 C 230 16, 490 170, 876 46"
            fill="none"
            stroke="rgba(237,230,223,0.16)"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <path
            ref={pathRef}
            d="M 24 140 C 230 16, 490 170, 876 46"
            fill="none"
            stroke="#b3202c"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Glowing Pin 1 */}
          <g className="edu-pin" style={{ transformOrigin: "268px 86px" }}>
            <circle cx="268" cy="86" r="18" fill="rgba(179,32,44,0.28)" />
            <circle cx="268" cy="86" r="7" fill="#ede6df" />
          </g>

          {/* Glowing Pin 2 */}
          <g className="edu-pin" style={{ transformOrigin: "652px 102px" }}>
            <circle cx="652" cy="102" r="18" fill="rgba(179,32,44,0.28)" />
            <circle cx="652" cy="102" r="7" fill="#b3202c" />
          </g>
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 -mt-4 md:-mt-8">
          {EDUCATION_JOURNEY.map((node, index) => (
            <div
              key={node.id}
              className="glass-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#b3202c]">
                <span>{node.tag}</span>
                {index === 0 ? (
                  <GraduationCap className="w-5 h-5" />
                ) : (
                  <Compass className="w-5 h-5" />
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-[#ede6df] leading-snug">
                  {node.title}
                </h3>
                <p className="text-sm text-[#ede6df]/85">{node.subtitle}</p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#ede6df]/65 pt-1">
                  {node.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
