import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

const GOVERNED = [
  "what they know",
  "what persists",
  "what they may access",
  "which model or tool executes",
  "what actions are permitted",
  "what state changes",
  "what happened",
  "what can be inspected or controlled",
];

export function Thesis() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-heading"
      className="border-b border-rule py-20 md:py-28"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionHeader
              address="00"
              eyebrow="Thesis"
              title={
                <span id="thesis-heading">
                  Intelligence alone is not a system.
                </span>
              }
              lede={
                <>
                  <p>
                    As models take on longer-running, higher-consequence work,
                    the hard problems move underneath the model. A capable system
                    still has to know what is true, remember what happened, hold
                    to what it is allowed to do, and leave behind a record
                    someone can check.
                  </p>
                  <p className="mt-5">
                    Those are runtime concerns. Prompts do not enforce them and
                    context windows do not preserve them. They belong to a layer
                    that outlives any single call.
                  </p>
                </>
              }
            />
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal className="border-t border-rule-strong pt-6">
              <p className="annot text-slate-dim">Governed by the runtime</p>
              <ul className="mt-6 grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-1">
                {GOVERNED.map((item, i) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-4 bg-ink py-3.5 transition-colors hover:bg-ink-raised"
                  >
                    <span className="annot w-6 shrink-0 text-slate-dim transition-colors group-hover:text-vurt">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] leading-snug text-bone">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
