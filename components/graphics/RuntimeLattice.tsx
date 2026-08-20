/**
 * Hero graphic — an orthographic section through a running system.
 * Ingress (models, agents) → context and memory → runtime → environment.
 * Pure SVG + CSS; no client JavaScript, no layout shift.
 */

const INGRESS_X = [104, 208, 312, 416];
const EGRESS_X = [88, 192, 296, 400, 472];

// Deterministic lattice: 11 × 5 cells inside the runtime block.
const LATTICE_COLS = 11;
const LATTICE_ROWS = 5;
const LATTICE_X0 = 76;
const LATTICE_Y0 = 300;
const LATTICE_STEP_X = 38;
const LATTICE_STEP_Y = 26;

// Cells that carry state, keyed as `${col}-${row}` — fixed, never random.
const RESIDENT = new Set([
  "1-0", "4-0", "9-0",
  "0-1", "3-1", "6-1", "7-1",
  "2-2", "5-2", "8-2", "10-2",
  "1-3", "6-3", "9-3",
  "3-4", "4-4", "8-4",
]);
const HOT = new Set(["4-0", "6-1", "5-2", "6-3", "4-4"]);

const ROUTE =
  "M208 62 L208 176 L344 176 L344 268 L344 352 L140 352 L140 452 L400 452";

export function RuntimeLattice({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 520"
      role="img"
      aria-labelledby="lattice-title lattice-desc"
      className={`lattice ${className ?? ""}`}
      fill="none"
    >
      <title id="lattice-title">
        Section through a system running on VURT
      </title>
      <desc id="lattice-desc">
        Models and agents enter through a context and memory band, pass into the
        VURT runtime holding persistent state, and act on tools, devices, and the
        surrounding environment.
      </desc>

      <defs>
        <linearGradient id="route-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-vurt)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--color-vurt)" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* ── ingress ─────────────────────────────────────────── */}
      <text x="40" y="34" className="svg-annot fill-slate-dim" fontSize="9">
        MODELS / AGENTS
      </text>
      <path d="M40 62H520" stroke="var(--color-rule-strong)" strokeWidth="1" />
      {INGRESS_X.map((x) => (
        <g key={`in-${x}`}>
          <rect
            x={x - 5}
            y={57}
            width={10}
            height={10}
            fill="var(--color-ink)"
            stroke="var(--color-slate-dim)"
            strokeWidth="1"
          />
          <path
            d={`M${x} 67V176`}
            stroke="var(--color-rule)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
        </g>
      ))}

      {/* ── context + memory band ───────────────────────────── */}
      <text x="40" y="164" className="svg-annot fill-slate-dim" fontSize="9">
        CONTEXT + MEMORY
      </text>
      <path d="M40 176H520" stroke="var(--color-rule-strong)" strokeWidth="1" />
      {Array.from({ length: 25 }, (_, i) => 40 + i * 20).map((x, i) => (
        <path
          key={`mem-${x}`}
          d={`M${x} 176v${i % 4 === 0 ? 9 : 5}`}
          stroke="var(--color-rule-strong)"
          strokeWidth="1"
        />
      ))}

      {/* ── runtime block ───────────────────────────────────── */}
      <rect
        x="40"
        y="240"
        width="480"
        height="180"
        stroke="var(--color-rule-strong)"
        strokeWidth="1"
        fill="var(--color-ink-raised)"
      />
      <path d="M40 268H520" stroke="var(--color-rule)" strokeWidth="1" />
      <text x="52" y="260" className="svg-annot fill-vurt" fontSize="9">
        VURT RUNTIME
      </text>
      <text x="470" y="260" className="svg-annot fill-slate-dim" fontSize="9">
        STATE
      </text>

      {Array.from({ length: LATTICE_COLS * LATTICE_ROWS }, (_, i) => {
        const col = i % LATTICE_COLS;
        const row = Math.floor(i / LATTICE_COLS);
        const key = `${col}-${row}`;
        const x = LATTICE_X0 + col * LATTICE_STEP_X;
        const y = LATTICE_Y0 + row * LATTICE_STEP_Y;
        if (HOT.has(key)) {
          return (
            <rect
              key={key}
              x={x - 3}
              y={y - 3}
              width={6}
              height={6}
              fill="var(--color-vurt)"
            />
          );
        }
        if (RESIDENT.has(key)) {
          return (
            <rect
              key={key}
              x={x - 2.5}
              y={y - 2.5}
              width={5}
              height={5}
              fill="var(--color-slate)"
            />
          );
        }
        return (
          <rect
            key={key}
            x={x - 1}
            y={y - 1}
            width={2}
            height={2}
            fill="var(--color-rule-strong)"
          />
        );
      })}

      {/* ── egress ──────────────────────────────────────────── */}
      {EGRESS_X.map((x) => (
        <path
          key={`out-${x}`}
          d={`M${x} 420V452`}
          stroke="var(--color-rule)"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
      ))}
      <path d="M40 452H520" stroke="var(--color-rule-strong)" strokeWidth="1" />
      {EGRESS_X.map((x) => (
        <rect
          key={`node-${x}`}
          x={x - 4}
          y={448}
          width={8}
          height={8}
          fill="var(--color-ink)"
          stroke="var(--color-slate-dim)"
          strokeWidth="1"
        />
      ))}
      <text x="40" y="480" className="svg-annot fill-slate-dim" fontSize="9">
        TOOLS / SOFTWARE / DEVICES / ENVIRONMENT
      </text>

      {/* ── routed path ─────────────────────────────────────── */}
      <path d={ROUTE} stroke="url(#route-fade)" strokeWidth="1.25" />
      <path
        d={ROUTE}
        stroke="var(--color-vurt)"
        strokeWidth="1.5"
        strokeDasharray="46 780"
        className="vurt-route"
      />
    </svg>
  );
}
