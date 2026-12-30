"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || CERTIFICATIONS.length === 0) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll(".cert-deal-card");
      gsap.fromTo(
        cards,
        {
          x: -140,
          opacity: 0,
          rotateY: -45,
          rotateZ: -6,
        },
        {
          x: 0,
          opacity: 1,
          rotateY: 0,
          rotateZ: 0,
          stagger: 0.16,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".cert-grid"),
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  if (CERTIFICATIONS.length === 0) return null;

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative z-10 min-h-[105vh] px-6 sm:px-10 lg:px-16 py-28 flex flex-col justify-center gap-12"
    >
      <div className="space-y-2 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
          04 · Credentials
        </p>
        <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.98]">
          Certifications
          <br />
          <span className="font-serif-accent">&amp; learning</span>
        </h2>
        <p className="text-xs sm:text-sm text-[#ede6df]/65 pt-2">
          Editable slots ready for your certificates — update{" "}
          <code className="text-[#ede6df]/90">src/data/portfolio.ts</code> or clear
          the list to hide this section.
        </p>
      </div>

      <div
        className="cert-grid grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl"
        style={{ perspective: "1000px" }}
      >
        {CERTIFICATIONS.map((cert, i) => (
          <div
            key={cert.id}
            className="cert-deal-card glass-surface rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 will-change-transform"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#b3202c]">
                <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-widest">
                  <Award className="w-4 h-4" />
                  0{i + 1}
                </span>
                {cert.isPlaceholder && (
                  <span className="text-[11px] text-[#ede6df]/50">Placeholder</span>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-[#ede6df]">
                  {cert.name}
                </h3>
                <p className="text-sm text-[#ede6df]/70">{cert.issuer}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#ede6df]/14 text-xs text-[#ede6df]/65">
              <span>{cert.date}</span>
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#ede6df] hover:text-[#b3202c] transition-colors"
                >
                  <span>View</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-[#ede6df]/45">Link pending</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
