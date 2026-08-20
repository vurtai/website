import { SITE } from "@/lib/site";
import { Wordmark } from "@/components/ui/Wordmark";

export function SiteFooter() {
  return (
    <footer className="py-14 md:py-16">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Wordmark />
            <p className="mt-5 max-w-sm text-pretty text-[0.925rem] leading-relaxed text-slate">
              {SITE.positioning} VURT builds runtime infrastructure for state,
              memory, permissions, routing, and controlled execution across AI
              systems.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="annot text-slate-dim">Site</p>
            <ul className="mt-5 space-y-3 text-[0.925rem]">
              <li>
                <a
                  href="#infrastructure"
                  className="text-slate transition-colors hover:text-bone"
                >
                  Infrastructure
                </a>
              </li>
              <li>
                <a
                  href="#architecture"
                  className="text-slate transition-colors hover:text-bone"
                >
                  Architecture
                </a>
              </li>
              <li>
                <a
                  href="#research"
                  className="text-slate transition-colors hover:text-bone"
                >
                  Engineering principles
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-10">
            <p className="annot text-slate-dim">Elsewhere</p>
            <ul className="mt-5 space-y-3 text-[0.925rem]">
              <li>
                <a
                  href={SITE.url}
                  className="text-slate transition-colors hover:text-bone"
                >
                  vurt.ai
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-slate transition-colors hover:text-bone"
                >
                  GitHub
                  <span aria-hidden="true" className="text-slate-dim">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="annot text-slate-dim">
            © {new Date().getFullYear()} VURT
          </p>
          <p className="annot text-slate-dim">
            Official website of VURT — vurt.ai
          </p>
        </div>
      </div>
    </footer>
  );
}
