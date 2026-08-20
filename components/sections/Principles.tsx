import { PRINCIPLES } from "@/lib/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Principles() {
  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-rule py-20 md:py-28"
    >
      <div className="shell">
        <SectionHeader
          address="03"
          eyebrow="Engineering principles"
          title={
            <span id="research-heading">
              How we decide what the runtime should do.
            </span>
          }
          lede="These are engineering commitments, not claims about outcomes. They are the constraints VURT designs under."
        />

        <ul className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={(i % 3) * 0.06}
              className="group bg-ink p-6 transition-colors duration-300 hover:bg-ink-raised md:p-8"
            >
              <span className="annot text-slate-dim transition-colors group-hover:text-vurt">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-balance font-display text-[1.15rem] leading-snug font-medium tracking-[-0.015em] text-bone md:text-[1.25rem]">
                {p.title}
              </h3>
              <p className="mt-3 text-pretty text-[0.925rem] leading-[1.7] text-slate">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
