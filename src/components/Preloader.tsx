"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

interface PreloaderProps {
  onReady: () => void;
}

export default function Preloader({ onReady }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let current = 0;

    // Preload the character image asset + document fonts
    const imgPromise = new Promise<void>((resolve) => {
      const img = new window.Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = PROFILE.characterImage;
    });

    const fontsPromise =
      typeof document !== "undefined" && document.fonts
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    let assetsDone = false;
    Promise.all([imgPromise, fontsPromise]).then(() => {
      assetsDone = true;
    });

    const interval = window.setInterval(() => {
      if (cancelled) return;
      const target = assetsDone ? 100 : 88;
      const step = assetsDone ? Math.max(4, Math.ceil((100 - current) * 0.28)) : 6;
      current = Math.min(target, current + step);
      setProgress(current);

      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          if (!cancelled) {
            setVisible(false);
            onReady();
          }
        }, 220);
      }
    }, 32);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [onReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050304] px-6 select-none"
          aria-live="polite"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 52% 48% at 50% 50%, rgba(110,10,18,0.38) 0%, transparent 72%)",
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-[0.34em] text-[#ede6df]/60">
              {PROFILE.fullName}
            </span>
            <div className="font-display text-[clamp(72px,18vw,168px)] leading-none tabular-nums text-[#ede6df]">
              {progress}
              <span className="text-[#9d212c]">%</span>
            </div>
            <div className="h-[1px] w-44 overflow-hidden bg-[#ede6df]/15">
              <div
                className="h-full bg-[#b3202c] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
