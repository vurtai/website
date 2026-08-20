"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export type ModuleKey =
  | "state"
  | "permissions"
  | "routing"
  | "execution"
  | "telemetry";

export const MODULES: { key: ModuleKey; label: string; note: string }[] = [
  { key: "state", label: "State", note: "Holds what is true." },
  { key: "permissions", label: "Permissions", note: "Decides what is allowed." },
  { key: "routing", label: "Routing", note: "Chooses what executes." },
  { key: "execution", label: "Execution", note: "Applies what changes." },
  { key: "telemetry", label: "Telemetry", note: "Records what happened." },
];

type Box = { x: number; y: number; w: number; h: number; label: string };

type Layout = {
  width: number;
  height: number;
  ingress: Box[];
  ingressEdges: string[];
  band: Box;
  runtime: { x: number; y: number; w: number; h: number };
  headerY: number;
  cells: Box[];
  edgeIn: (i: number) => string;
  edgeOut: (i: number) => string;
  bus: string;
  egress: Box[];
  egressEdges: string[];
  labelSize: number;
  annotSize: number;
};

const WIDE: Layout = (() => {
  const cells = MODULES.map((m, i) => ({
    x: 102 + i * 153,
    y: 304,
    w: 144,
    h: 118,
    label: m.label,
  }));
  return {
    width: 960,
    height: 604,
    labelSize: 15,
    annotSize: 10,
    ingress: [
      { x: 208, y: 44, w: 200, h: 46, label: "Models" },
      { x: 552, y: 44, w: 200, h: 46, label: "Agents" },
    ],
    ingressEdges: ["M308 90V150", "M652 90V150"],
    band: { x: 80, y: 150, w: 800, h: 46, label: "Context + memory" },
    runtime: { x: 80, y: 254, w: 800, h: 200 },
    headerY: 292,
    cells,
    edgeIn: (i) => `M${cells[i].x + cells[i].w / 2} 196V304`,
    edgeOut: (i) => `M${cells[i].x + cells[i].w / 2} 422V490`,
    bus: "M80 490H880",
    egress: [
      { x: 80, y: 538, w: 182, h: 46, label: "Tools" },
      { x: 286, y: 538, w: 182, h: 46, label: "Software" },
      { x: 492, y: 538, w: 182, h: 46, label: "Devices" },
      { x: 698, y: 538, w: 182, h: 46, label: "Environment" },
    ],
    egressEdges: ["M171 490V538", "M377 490V538", "M583 490V538", "M789 490V538"],
  };
})();

const NARROW: Layout = (() => {
  const cells = MODULES.map((m, i) => ({
    x: 52,
    y: 254 + i * 62,
    w: 304,
    h: 50,
    label: m.label,
  }));
  return {
    width: 400,
    height: 800,
    labelSize: 14,
    annotSize: 10,
    ingress: [
      { x: 8, y: 24, w: 182, h: 44, label: "Models" },
      { x: 210, y: 24, w: 182, h: 44, label: "Agents" },
    ],
    ingressEdges: ["M99 68V116", "M301 68V116"],
    band: { x: 8, y: 116, w: 384, h: 44, label: "Context + memory" },
    runtime: { x: 8, y: 208, w: 384, h: 372 },
    headerY: 238,
    cells,
    edgeIn: (i) => `M28 226V${cells[i].y + cells[i].h / 2}H52`,
    edgeOut: (i) =>
      `M${cells[i].x + cells[i].w} ${cells[i].y + cells[i].h / 2}H374V616`,
    bus: "M8 616H392",
    egress: [
      { x: 8, y: 648, w: 182, h: 44, label: "Tools" },
      { x: 210, y: 648, w: 182, h: 44, label: "Software" },
      { x: 8, y: 712, w: 182, h: 44, label: "Devices" },
      { x: 210, y: 712, w: 182, h: 44, label: "Environment" },
    ],
    egressEdges: ["M99 616V648", "M301 616V648", "M99 692V712", "M301 692V712"],
  };
})();

function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  return narrow;
}

export function ArchitectureGraph({
  active,
  onActivate,
}: {
  active: ModuleKey;
  onActivate: (key: ModuleKey) => void;
}) {
  const narrow = useNarrow();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const L = narrow ? NARROW : WIDE;
  const activeIndex = MODULES.findIndex((m) => m.key === active);

  const rule = "var(--color-rule-strong)";
  const dim = "var(--color-slate-dim)";

  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="img"
      aria-label="An intelligent system operating through the VURT runtime: models and agents pass through context and memory into the runtime, which governs state, permissions, routing, execution, and telemetry, and acts on tools, software, devices, and the environment."
      className="h-auto w-full"
      fill="none"
    >
      {/* ingress */}
      {L.ingress.map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            stroke={rule}
            fill="var(--color-ink-raised)"
          />
          <text
            x={b.x + b.w / 2}
            y={b.y + b.h / 2 + 5}
            textAnchor="middle"
            fontSize={L.labelSize}
            className="fill-bone"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {b.label}
          </text>
        </g>
      ))}
      {L.ingressEdges.map((d) => (
        <path key={d} d={d} stroke={rule} strokeDasharray="3 5" />
      ))}

      {/* context + memory */}
      <rect
        x={L.band.x}
        y={L.band.y}
        width={L.band.w}
        height={L.band.h}
        stroke={rule}
        fill="var(--color-ink-raised)"
      />
      <text
        x={L.band.x + 16}
        y={L.band.y + L.band.h / 2 + 5}
        fontSize={L.labelSize}
        className="fill-bone"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {L.band.label}
      </text>
      <text
        x={L.band.x + L.band.w - 16}
        y={L.band.y + L.band.h / 2 + 4}
        textAnchor="end"
        fontSize={L.annotSize}
        className="svg-annot fill-slate-dim"
      >
        PERSISTED
      </text>

      {/* runtime */}
      <rect
        x={L.runtime.x}
        y={L.runtime.y}
        width={L.runtime.w}
        height={L.runtime.h}
        stroke="var(--color-slate-dim)"
        fill="var(--color-ink-sunken)"
      />
      <path
        d={`M${L.runtime.x} ${L.headerY}H${L.runtime.x + L.runtime.w}`}
        stroke={rule}
      />
      <text
        x={L.runtime.x + 16}
        y={L.headerY - 14}
        fontSize={L.annotSize}
        className="svg-annot fill-vurt"
      >
        VURT RUNTIME
      </text>

      {narrow && (
        <path
          d={`M28 226V${L.cells[L.cells.length - 1].y + L.cells[L.cells.length - 1].h / 2}`}
          stroke={rule}
        />
      )}

      {/* edges in / out */}
      {MODULES.map((m, i) => {
        const on = i === activeIndex;
        return (
          <g key={`edge-${m.key}`}>
            <path
              d={L.edgeIn(i)}
              stroke={on ? "var(--color-vurt)" : rule}
              strokeDasharray={on ? undefined : "3 5"}
              className={on && mounted && !reduced ? "vurt-edge" : undefined}
            />
            <path
              d={L.edgeOut(i)}
              stroke={on ? "var(--color-vurt)" : rule}
              strokeDasharray={on ? undefined : "3 5"}
              className={on && mounted && !reduced ? "vurt-edge" : undefined}
            />
          </g>
        );
      })}

      {/* module cells */}
      {L.cells.map((b, i) => {
        const on = i === activeIndex;
        return (
          <g
            key={b.label}
            onMouseEnter={() => onActivate(MODULES[i].key)}
            className="cursor-pointer"
          >
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              stroke={on ? "var(--color-vurt)" : rule}
              fill={on ? "var(--color-ink-raised)" : "transparent"}
            />
            <text
              x={b.x + 14}
              y={b.y + (narrow ? b.h / 2 + 5 : 30)}
              fontSize={L.labelSize}
              className={on ? "fill-bone" : "fill-slate"}
              style={{ fontFamily: "var(--font-display)" }}
            >
              {b.label}
            </text>
            <text
              x={narrow ? b.x + b.w - 14 : b.x + 14}
              y={narrow ? b.y + b.h / 2 + 4 : b.y + b.h - 16}
              textAnchor={narrow ? "end" : "start"}
              fontSize={L.annotSize}
              className={on ? "svg-annot fill-vurt" : "svg-annot fill-slate-dim"}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
            {!narrow && (
              <path
                d={`M${b.x + 14} ${b.y + 46}H${b.x + b.w - 14}`}
                stroke={on ? "var(--color-vurt-dim)" : rule}
              />
            )}
          </g>
        );
      })}

      {/* effect bus */}
      <path d={L.bus} stroke="var(--color-slate-dim)" />
      {L.egressEdges.map((d) => (
        <path key={d} d={d} stroke={rule} strokeDasharray="3 5" />
      ))}

      {/* egress */}
      {L.egress.map((b) => (
        <g key={b.label}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            stroke={rule}
            fill="var(--color-ink-raised)"
          />
          <text
            x={b.x + b.w / 2}
            y={b.y + b.h / 2 + 5}
            textAnchor="middle"
            fontSize={L.labelSize}
            className="fill-bone"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {b.label}
          </text>
        </g>
      ))}

      <text
        x={L.runtime.x}
        y={L.height - 6}
        fontSize={L.annotSize}
        fill={dim}
        className="svg-annot"
      >
        EFFECTS APPLIED THROUGH THE RUNTIME
      </text>
    </svg>
  );
}
