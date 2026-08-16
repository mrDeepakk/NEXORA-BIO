export interface ResearchArea {
  index: string;
  title: string;
  description: string;
  code: string;
  metrics: { label: string; value: string }[];
  accent: "lime" | "teal";
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    index: "01",
    title: "Computational Biology",
    description:
      "Models that decode complex biological systems — turning millions of noisy observations into predictive structure.",
    code: "NX·CB",
    metrics: [
      { label: "MODEL", value: "GEN-7" },
      { label: "RESOLUTION", value: "Å-LEVEL" },
    ],
    accent: "lime",
  },
  {
    index: "02",
    title: "Precision Engineering",
    description:
      "Engineering biological processes with measurable accuracy — designing systems that behave the way we intend them to.",
    code: "NX·PE",
    metrics: [
      { label: "CONTROL", value: "±0.3%" },
      { label: "FEEDBACK", value: "REAL-TIME" },
    ],
    accent: "teal",
  },
  {
    index: "03",
    title: "Molecular Intelligence",
    description:
      "Transforming biological signals into actionable insights — reading complexity at the scale it actually occurs.",
    code: "NX·MI",
    metrics: [
      { label: "SIGNALS", value: "MULTI-MODAL" },
      { label: "LATENCY", value: "SUB-SECOND" },
    ],
    accent: "lime",
  },
  {
    index: "04",
    title: "Scalable Research",
    description:
      "Moving discoveries from controlled environments toward real-world applications without losing fidelity.",
    code: "NX·SR",
    metrics: [
      { label: "SCALE", value: "PROTOCOL" },
      { label: "PATH", value: "LAB → FIELD" },
    ],
    accent: "teal",
  },
];

export interface Stage {
  index: string;
  title: string;
  description: string;
}

export const PIPELINE_STAGES: Stage[] = [
  {
    index: "01",
    title: "Discover",
    description: "Unstructured biological questions, opened into testable hypotheses.",
  },
  {
    index: "02",
    title: "Model",
    description: "Hypotheses become computational models with defined parameters.",
  },
  {
    index: "03",
    title: "Engineer",
    description: "Models are translated into precise, measurable biological systems.",
  },
  {
    index: "04",
    title: "Validate",
    description: "Every output is tested against real-world biological reality.",
  },
  {
    index: "05",
    title: "Scale",
    description: "Validated systems are expanded toward practical application.",
  },
];