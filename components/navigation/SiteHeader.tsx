"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-rule bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-[4.5rem]">
        <a
          href="#top"
          className="-m-2 p-2"
          aria-label="VURT — home"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="group relative inline-flex items-center gap-1.5 py-1 text-sm text-slate transition-colors hover:text-bone"
                >
                  {link.label}
                  {link.external && (
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className="h-2.5 w-2.5 text-slate-dim transition-colors group-hover:text-vurt"
                    >
                      <path
                        d="M3 9L9 3M9 3H4.2M9 3v4.8"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        fill="none"
                      />
                    </svg>
                  )}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-vurt transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
            <path
              d={open ? "M4 4l12 12M16 4L4 16" : "M2 6h16M2 13h16"}
              stroke="currentColor"
              strokeWidth="1.4"
              fill="none"
            />
          </svg>
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Primary mobile"
        hidden={!open}
        className="border-t border-rule md:hidden"
      >
        <ul className="shell flex flex-col py-2">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                {...(link.external
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className="flex items-center justify-between border-b border-rule/60 py-4 text-[0.95rem] text-bone last:border-b-0"
              >
                {link.label}
                <span className="annot text-slate-dim">
                  {link.external ? "↗" : "→"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
