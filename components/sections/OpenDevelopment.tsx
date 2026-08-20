import { SITE } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Mark } from "@/components/ui/Wordmark";

export function OpenDevelopment() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-b border-rule py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="hairfield pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(90%_70%_at_15%_50%,black,transparent_70%)]"
      />
      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeader
              address="04"
              eyebrow="Open development"
              title={<span id="about-heading">Engineering in the open.</span>}
              lede="VURT builds foundational control infrastructure for intelligent systems: the runtime layer beneath increasingly autonomous AI. Work in progress is published where it can be read, run, and argued with."
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group block border border-rule-strong bg-ink-raised p-7 transition-colors hover:border-vurt md:p-9"
            >
              <div className="flex items-start justify-between">
                <Mark className="h-7 w-7 text-bone" />
                <span
                  aria-hidden="true"
                  className="text-slate-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vurt"
                >
                  ↗
                </span>
              </div>
              <p className="mt-8 font-display text-2xl font-medium tracking-[-0.02em] text-bone">
                github.com/vurtai
              </p>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                The VURT GitHub organization — runtime components, interfaces,
                and technical work as it is developed.
              </p>
              <span className="annot mt-8 inline-flex items-center gap-2 text-slate-dim transition-colors group-hover:text-vurt">
                Open the organization
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
