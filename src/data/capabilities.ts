export interface Capability {
  index: string;
  title: string;
  description: string;
  keywords: string[];
}

export const CAPABILITIES: Capability[] = [
  {
    index: "01",
    title: "Biological Modeling",
    description: "Turning biological complexity into computational models that can be probed, tested, and understood.",
    keywords: ["SIMULATION", "STRUCTURE", "DYNAMICS"],
  },
  {
    index: "02",
    title: "Molecular Discovery",
    description: "Finding patterns hidden within biological systems — patterns invisible to conventional analysis.",
    keywords: ["PATTERN", "SCREEN", "HIT-RATE"],
  },
  {
    index: "03",
    title: "Precision Systems",
    description: "Designing highly controlled biological processes where every parameter is intentional.",
    keywords: ["CONTROL", "TOLERANCE", "REPRODUCIBLE"],
  },
  {
    index: "04",
    title: "Data Intelligence",
    description: "Converting biological data into meaningful signals — not dashboards, but understanding.",
    keywords: ["SIGNAL", "INFERENCE", "CONFIDENCE"],
  },
  {
    index: "05",
    title: "Translational Research",
    description: "Moving scientific discoveries toward practical applications with a clear path to impact.",
    keywords: ["PIPELINE", "VALIDATION", "DELIVERY"],
  },
  {
    index: "06",
    title: "Scalable Platforms",
    description: "Building systems capable of supporting future research at a scale biology demands.",
    keywords: ["INFRASTRUCTURE", "AUTOMATION", "THROUGHPUT"],
  },
];