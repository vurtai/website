type Props = {
  className?: string;
  /** Render the mark only, without the VURT wordmark. */
  markOnly?: boolean;
};

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      {/* ingress rail */}
      <path d="M3 5.5H21" stroke="currentColor" strokeWidth="1.5" />
      {/* convergence */}
      <path
        d="M6 5.5L12 18.5L18 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      {/* execution point */}
      <rect x="10.25" y="17" width="3.5" height="3.5" className="fill-vurt" />
    </svg>
  );
}

export function Wordmark({ className, markOnly = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Mark className="h-6 w-6 text-bone" />
      {!markOnly && (
        <span className="font-display text-[0.95rem] font-semibold tracking-[0.28em] text-bone">
          VURT
        </span>
      )}
    </span>
  );
}
