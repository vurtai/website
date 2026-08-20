import { SITE } from "@/lib/site";
import { RuntimeLattice } from "@/components/graphics/RuntimeLattice";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-rule pt-28 pb-16 md:pt-36 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="hairfield pointer-events-none absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(120%_80%_at_70%_0%,black,transparent_72%)]"
      />
      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 xl:col-span-6">
            <p className="annot text-slate-dim">
              <span className="text-vurt">VURT</span>
              <span className="mx-2 text-rule-strong">/</span>
              Runtime infrastructure
            </p>

            <h1 className="mt-7 max-w-[15ch] text-balance font-display text-[clamp(2.5rem,1.2rem+5.4vw,5.25rem)] leading-[0.98] font-medium tracking-[-0.035em] text-bone">
              Infrastructure for intelligent systems.
            </h1>

            <p className="mt-8 max-w-xl text-pretty text-[clamp(1rem,0.94rem+0.4vw,1.25rem)] leading-[1.6] text-slate">
              {SITE.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#architecture"
                className="group inline-flex items-center gap-3 border border-rule-strong bg-ink-raised px-5 py-3 text-sm font-medium text-bone transition-colors hover:border-vurt"
              >
                See the architecture
                <span
                  aria-hidden="true"
                  className="text-vurt transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer noopener"
                className="group inline-flex items-center gap-2 py-3 text-sm text-slate transition-colors hover:text-bone"
              >
                Engineering in the open
                <span className="annot text-slate-dim transition-colors group-hover:text-vurt">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 xl:col-span-6 xl:col-start-7">
            <RuntimeLattice className="h-auto w-full max-w-[34rem] lg:ml-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
