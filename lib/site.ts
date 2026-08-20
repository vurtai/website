export const SITE = {
  name: "VURT",
  url: "https://vurt.ai",
  github: "https://github.com/vurtai",
  positioning: "Infrastructure for intelligent systems.",
  description:
    "VURT builds runtime infrastructure for state, memory, permissions, routing, and controlled execution across AI systems.",
} as const;

export type SectionId =
  | "thesis"
  | "infrastructure"
  | "architecture"
  | "research"
  | "about";

/** Sections addressable from the runtime rail and the navigation. */
export const SECTIONS: { id: SectionId; label: string; address: string }[] = [
  { id: "thesis", label: "Thesis", address: "00" },
  { id: "infrastructure", label: "Infrastructure", address: "01" },
  { id: "architecture", label: "Architecture", address: "02" },
  { id: "research", label: "Research", address: "03" },
  { id: "about", label: "About", address: "04" },
];

export const NAV_LINKS: { href: string; label: string; external?: boolean }[] = [
  { href: "#infrastructure", label: "Infrastructure" },
  { href: "#architecture", label: "Architecture" },
  { href: "#research", label: "Research" },
  { href: SITE.github, label: "GitHub", external: true },
];

export type Layer = {
  key: string;
  name: string;
  summary: string;
  detail: string;
  question: string;
};

export const LAYERS: Layer[] = [
  {
    key: "state",
    name: "State",
    question: "What is true right now?",
    summary: "Persistent representation of system and world state.",
    detail:
      "A typed, durable record of the system and the environment it operates in — held outside any single model call, so it survives restarts, model swaps, and long-running work.",
  },
  {
    key: "memory",
    name: "Memory",
    question: "What persists?",
    summary: "Structured memory beyond transient model context.",
    detail:
      "Memory as a first-class store with defined write paths, retention, and retrieval — rather than whatever happens to fit in a context window at the moment of inference.",
  },
  {
    key: "permissions",
    name: "Permissions",
    question: "What is allowed?",
    summary: "Explicit authority and execution boundaries.",
    detail:
      "Authority declared ahead of execution: which actor may read which state, call which tool, and change what. Boundaries are checked at the runtime, not requested of the model.",
  },
  {
    key: "routing",
    name: "Routing",
    question: "What executes?",
    summary: "Selection and coordination of models, agents, tools, and resources.",
    detail:
      "Work is directed to the model, agent, or tool that should handle it, under constraints the caller does not control — keeping the system independent of any one provider.",
  },
  {
    key: "execution",
    name: "Execution",
    question: "What changes?",
    summary: "Controlled runtime behaviour and state transitions.",
    detail:
      "Actions run as bounded transitions against known state. Effects are applied through the runtime, so what a system did and what changed remain the same record.",
  },
  {
    key: "observability",
    name: "Observability",
    question: "What happened?",
    summary: "Inspectable telemetry around decisions, actions, and outcomes.",
    detail:
      "Decisions, routes, permission checks, and state transitions are emitted as inspectable signal — so behaviour can be reconstructed after the fact rather than inferred.",
  },
];

export const PRINCIPLES: { title: string; body: string }[] = [
  {
    title: "Explicit state over hidden state",
    body: "If a system depends on it, it should be represented, typed, and readable — not implied by a prompt or reconstructed from a transcript.",
  },
  {
    title: "Controlled execution over unconstrained autonomy",
    body: "Capability is granted, not assumed. The runtime decides what an actor may do; the actor decides what to attempt.",
  },
  {
    title: "Inspectability over opacity",
    body: "Any decision that changes state should leave a record precise enough to reconstruct it later.",
  },
  {
    title: "Deterministic boundaries around probabilistic systems",
    body: "Models are probabilistic. The interfaces around them — permissions, transitions, effects — should not be.",
  },
  {
    title: "Model independence",
    body: "State, memory, and authority outlive the model that used them. No layer should assume a single provider or generation.",
  },
  {
    title: "Composable infrastructure",
    body: "Each concern stands alone and composes with the rest. Adopting one part should not require adopting all of it.",
  },
];
