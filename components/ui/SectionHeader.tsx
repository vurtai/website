import type { ReactNode } from "react";

type Props = {
  address: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
};

export function SectionHeader({
  address,
  eyebrow,
  title,
  lede,
  className,
}: Props) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3 text-slate-dim">
        <span className="annot text-vurt">{address}</span>
        <span className="h-px w-8 bg-rule-strong" aria-hidden="true" />
        <span className="annot text-slate">{eyebrow}</span>
      </div>
      <h2 className="mt-6 max-w-3xl text-balance font-display text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)] leading-[1.06] font-medium tracking-[-0.025em] text-bone">
        {title}
      </h2>
      {lede && (
        <div className="mt-6 max-w-2xl text-pretty text-[clamp(0.975rem,0.92rem+0.25vw,1.125rem)] leading-[1.65] text-slate">
          {lede}
        </div>
      )}
    </div>
  );
}
