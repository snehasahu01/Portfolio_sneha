"use client";

import { PROFILE } from "@/data/portfolio";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/**
 * Plain-text header navigation with zero background, badge, or capsule.
 * No scroll indicator or frame counter included.
 */
export default function Header({ onNavigate }: HeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 sm:px-10 lg:px-16 py-6 pointer-events-none">
      <button
        type="button"
        onClick={() => onNavigate("hero")}
        className="pointer-events-auto text-xs font-semibold uppercase tracking-[0.26em] text-[#ede6df] hover:text-[#b3202c] transition-colors cursor-pointer"
      >
        {PROFILE.firstName}
      </button>

      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-4 sm:gap-7 lg:gap-9"
      >
        {NAV_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`text-xs sm:text-[13px] tracking-wide text-[#ede6df]/80 hover:text-[#ede6df] transition-colors cursor-pointer ${
              item.id === "education" ? "hidden sm:inline-block" : ""
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
