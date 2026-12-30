"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FACT_STRIP, PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = PROFILE.aboutStatement.split(" ");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Word-by-word scroll reveal lighting
      const wordEls = section.querySelectorAll(".about-word");
      gsap.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: section.querySelector(".about-sticky"),
            start: "top 72%",
            end: "bottom 58%",
            scrub: 0.6,
          },
        }
      );

      // Count up real factual numbers (5 projects, 4 skill domains)
      const countEls = section.querySelectorAll<HTMLElement>("[data-count-target]");
      countEls.forEach((el) => {
        const target = Number(el.dataset.countTarget || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const n = Math.round(obj.val);
            el.textContent = n < 10 ? `0${n}` : `${n}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 min-h-[155vh] sm:min-h-[190vh] px-6 sm:px-10 lg:px-16 py-24"
    >
      <div className="about-sticky md:sticky md:top-0 md:h-screen flex flex-col justify-center gap-12 max-w-4xl">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
            01 · About
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight leading-[1.04]">
            Turning raw data into
            <br />
            <span className="font-serif-accent">clear intelligence</span>
          </h2>
          <p className="text-xl sm:text-2xl lg:text-[30px] leading-[1.32] font-normal text-[#ede6df] max-w-3xl pt-2">
            {words.map((word, idx) => (
              <span key={`${word}-${idx}`} className="about-word inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Single glass strip with strictly factual details */}
        <div className="glass-surface rounded-2xl p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {FACT_STRIP.map((item) => (
            <div key={item.label} className="space-y-1">
              {item.isNumeric ? (
                <div
                  data-count-target={item.value}
                  className="font-display text-4xl sm:text-5xl leading-none text-[#ede6df] tabular-nums"
                >
                  00
                </div>
              ) : (
                <div className="font-display text-4xl sm:text-5xl leading-none text-[#b3202c]">
                  {item.displayText}
                </div>
              )}
              <div className="text-xs sm:text-[13px] text-[#ede6df]/70 tracking-wide">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
