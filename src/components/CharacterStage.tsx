"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fixed full-screen character backdrop showcasing Sneha's uploaded 3D render
 * blended seamlessly into the dark oxblood studio environment.
 * GSAP ScrollTrigger smoothly shifts framing across each section while cursor
 * movement adds subtle parallax depth.
 */
export default function CharacterStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rig = rigRef.current;
    const parallax = parallaxRef.current;
    const scrim = scrimRef.current;
    if (!rig || !parallax || !scrim) return;

    const mm = gsap.matchMedia();

    // Subtle cursor parallax
    const xTo = gsap.quickTo(parallax, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(parallax, "y", { duration: 0.7, ease: "power3.out" });

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      xTo(nx * 18);
      yTo(ny * 8);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    mm.add("(min-width: 768px)", () => {
      // Initial desktop Hero framing: full-body standing crisp on the right
      gsap.set(rig, {
        xPercent: 0,
        yPercent: 0,
        scale: 1,
        opacity: 1,
        transformOrigin: "50% 18%",
      });

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: "#portfolio-root",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      // Hero -> About: gentle close-up editorial zoom toward face/upper portrait
      master
        .to(rig, {
          scale: 1.46,
          xPercent: -10,
          yPercent: 2,
          opacity: 0.52,
          ease: "power2.inOut",
          duration: 1.2,
        })
        // Skills: waist-up framed behind the translucent glass console
        .to(rig, {
          scale: 1.18,
          xPercent: -24,
          yPercent: 2,
          opacity: 0.34,
          ease: "power2.inOut",
          duration: 1.1,
        })
        // Projects: subtle softened backdrop behind horizontal reel
        .to(rig, {
          scale: 1.06,
          xPercent: -14,
          yPercent: 0,
          opacity: 0.25,
          ease: "power2.inOut",
          duration: 1.5,
        })
        // Certifications: slightly brighter return
        .to(rig, {
          scale: 1.1,
          xPercent: -8,
          opacity: 0.36,
          ease: "power2.inOut",
          duration: 0.9,
        })
        // Education -> Contact: full-body reveal down to the white sneakers
        .to(rig, {
          scale: 1,
          xPercent: 0,
          yPercent: 0,
          opacity: 0.92,
          ease: "power2.out",
          duration: 1.1,
        });

      return () => {
        master.kill();
      };
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile: full character framed near the top with clean headroom
      gsap.set(rig, {
        xPercent: 0,
        yPercent: 0,
        scale: 1,
        opacity: 0.92,
        transformOrigin: "50% 18%",
      });

      const mobileTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#portfolio-root",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      mobileTl
        .to(rig, { scale: 1.12, opacity: 0.28, duration: 1.0 })
        .to(rig, { scale: 1.04, opacity: 0.22, duration: 2.2 })
        .to(rig, { scale: 1.0, opacity: 0.56, duration: 1.0 });

      return () => {
        mobileTl.kill();
      };
    });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={parallaxRef}
        className="absolute inset-0 flex items-start md:items-end justify-center md:justify-end"
      >
        <div
          ref={rigRef}
          className="relative mt-10 md:mt-0 h-[56vh] sm:h-[64vh] md:h-[96vh] w-auto aspect-[804/1389] md:mr-[5vw] lg:mr-[7vw] flex items-end justify-center will-change-transform"
        >
          {/* Soft studio halo directly behind character */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 62% 58% at 50% 42%, rgba(140,15,26,0.34) 0%, transparent 72%)",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.characterImage}
            alt="3D character portrait of Sneha Sahu in an all-black blazer outfit and white sneakers"
            className="character-mask h-full w-full object-contain select-none"
            draggable={false}
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Left readability scrim for desktop editorial text */}
      <div
        ref={scrimRef}
        className="hidden md:block absolute inset-y-0 left-0 w-[64%]"
        style={{
          background:
            "linear-gradient(to right, rgba(8,4,3,0.94) 0%, rgba(8,4,3,0.72) 48%, transparent 100%)",
        }}
      />

      {/* Mobile bottom readability gradient */}
      <div
        className="md:hidden absolute inset-x-0 bottom-0 h-[58vh]"
        style={{
          background:
            "linear-gradient(to top, rgba(8,4,3,0.96) 0%, rgba(8,4,3,0.72) 46%, transparent 100%)",
        }}
      />

      {/* Subtle bottom studio fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to top, #080403 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
