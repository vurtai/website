"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger, in seconds. */
  delay?: number;
  as?: "div" | "li" | "section";
};

/**
 * Enter-on-scroll wrapper.
 *
 * Deliberately conservative: anything already at or above the viewport when the
 * observer first reports is shown immediately, so fast scrolling, deep links,
 * and restored scroll positions can never leave content stranded at opacity 0.
 * Under `prefers-reduced-motion` the CSS shows everything with no transition.
 */
export function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const props = {
    ref: ref as React.Ref<never>,
    className: `reveal${shown ? " is-in" : ""}${className ? ` ${className}` : ""}`,
    style: delay ? { transitionDelay: `${delay}s` } : undefined,
  };

  if (as === "li") return <li {...props}>{children}</li>;
  if (as === "section") return <section {...props}>{children}</section>;
  return <div {...props}>{children}</div>;
}
