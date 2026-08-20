"use client";

import { useState } from "react";
import {
  ArchitectureGraph,
  MODULES,
  type ModuleKey,
} from "@/components/graphics/ArchitectureGraph";
import { SectionHeader } from "@/components/ui/SectionHeader";

const DETAIL: Record<ModuleKey, string> = {
  state:
    "Every actor operates against a shared, typed representation of system and world state. State is not reconstructed per call; it is the thing calls operate on.",
  permissions:
    "Authority is resolved before an action runs. The runtime answers whether this actor, in this state, may take this action — the model never grants itself capability.",
  routing:
    "Requests are directed to the model, agent, or tool that should handle them, under policy the caller does not set. Providers can change without redefining the surrounding system architecture.",
  execution:
    "An approved action becomes a bounded transition: effects applied, state advanced, result returned. Partial and failed transitions are handled by the runtime, not the prompt.",
  telemetry:
    "Each decision, route, check, and transition emits signal. Behaviour can be replayed and inspected after the fact instead of being inferred from output.",
};

export function Architecture() {
  const [active, setActive] = useState<ModuleKey>("state");

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-rule py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeader
          address="02"
          eyebrow="Architecture"
          title={
            <span id="architecture-heading">
              A control layer between the model and the world.
            </span>
          }
          lede="Models and agents do not act on the environment directly. They act through a runtime that holds state, resolves authority, routes work, applies effects, and records the result."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="border border-rule bg-ink-raised/40 p-4 sm:p-6">
              <ArchitectureGraph active={active} onActivate={setActive} />
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="annot text-slate-dim">Runtime modules</p>
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Select a runtime module"
            >
              {MODULES.map((m) => {
                const on = m.key === active;
                return (
                  <button
                    key={m.key}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(m.key)}
                    onFocus={() => setActive(m.key)}
                    className={`border px-3.5 py-2 text-sm transition-colors ${
                      on
                        ? "border-vurt bg-vurt/10 text-bone"
                        : "border-rule-strong text-slate hover:border-slate-dim hover:text-bone"
                    }`}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>

            <div
              aria-live="polite"
              className="mt-8 border-t border-rule-strong pt-6"
            >
              <p className="font-display text-xl font-medium tracking-[-0.02em] text-bone">
                {MODULES.find((m) => m.key === active)?.note}
              </p>
              <p className="mt-4 text-pretty text-[0.95rem] leading-[1.7] text-slate">
                {DETAIL[active]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
