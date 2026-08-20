"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LAYERS } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Layers() {
  const [open, setOpen] = useState<string>(LAYERS[0].key);
  const reduced = useReducedMotion();

  return (
    <section
      id="infrastructure"
      aria-labelledby="infrastructure-heading"
      className="border-b border-rule py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeader
          address="01"
          eyebrow="Infrastructure"
          title={
            <span id="infrastructure-heading">
              Six concerns, one runtime.
            </span>
          }
          lede="Each answers a question a system must be able to answer about itself. They are separable, and they are meant to compose."
        />

        <ul className="mt-14 border-t border-rule-strong">
          {LAYERS.map((layer, i) => {
            const isOpen = open === layer.key;
            return (
              <li key={layer.key} className="border-b border-rule">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? "" : layer.key)}
                    aria-expanded={isOpen}
                    aria-controls={`layer-${layer.key}`}
                    className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 text-left md:grid-cols-[3.5rem_minmax(0,14rem)_1fr_auto] md:gap-x-8 md:py-7"
                  >
                    <span
                      className={`annot transition-colors ${
                        isOpen
                          ? "text-vurt"
                          : "text-slate-dim group-hover:text-slate"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.35rem,1.1rem+1vw,2rem)] leading-tight font-medium tracking-[-0.02em] transition-colors ${
                        isOpen ? "text-bone" : "text-bone/85 group-hover:text-bone"
                      }`}
                    >
                      {layer.name}
                    </span>
                    <span className="col-start-2 row-start-2 mt-2 text-[0.9rem] leading-snug text-slate md:col-start-3 md:row-start-1 md:mt-0 md:text-[0.95rem]">
                      {layer.summary}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`col-start-3 row-start-1 justify-self-end text-lg leading-none transition-transform duration-300 md:col-start-4 ${
                        isOpen
                          ? "rotate-45 text-vurt"
                          : "text-slate-dim group-hover:text-slate"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`layer-${layer.key}`}
                      key="panel"
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 md:grid-cols-[3.5rem_minmax(0,14rem)_1fr] md:gap-x-8">
                        <span className="hidden md:block" />
                        <p className="annot text-slate-dim">
                          {layer.question}
                        </p>
                        <p className="max-w-2xl text-pretty text-[0.975rem] leading-[1.65] text-slate">
                          {layer.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
