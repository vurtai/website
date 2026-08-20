"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/site";

/**
 * A persistent vertical rail: the page read as an execution trace.
 * Decorative-adjacent, but it carries real position information, so it is
 * exposed as a navigation landmark rather than hidden from assistive tech.
 */
export function RuntimeRail() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section"
      className="pointer-events-none fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 min-[1440px]:block min-[1920px]:left-8"
    >
      <div className="relative flex gap-3 min-[1920px]:gap-4">
        <div className="relative w-px bg-rule-strong" aria-hidden="true">
          <div
            className="absolute inset-x-0 top-0 bg-vurt transition-[height] duration-200 ease-out"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <ul className="pointer-events-auto flex flex-col gap-6 py-1">
          {SECTIONS.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={section.label}
                  className="group flex items-center gap-2.5"
                >
                  <span
                    className={`annot transition-colors ${
                      isActive ? "text-vurt" : "text-slate-dim"
                    }`}
                  >
                    {section.address}
                  </span>
                  <span
                    className={`annot hidden transition-all duration-300 group-hover:text-bone min-[1920px]:inline ${
                      isActive
                        ? "text-slate opacity-100"
                        : "text-slate-dim opacity-0 group-focus-visible:opacity-100 group-hover:opacity-100"
                    }`}
                  >
                    {section.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
