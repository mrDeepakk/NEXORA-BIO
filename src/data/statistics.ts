export interface Statistic {
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  detail: string;
}

export const STATISTICS: Statistic[] = [
  {
    value: 18,
    decimals: 0,
    suffix: "+",
    label: "Research Programs",
    detail: "Active programs across four core disciplines.",
  },
  {
    value: 97.4,
    decimals: 1,
    suffix: "%",
    label: "Model Accuracy",
    detail: "Predictive fidelity on validated biological models.",
  },
  {
    value: 42,
    decimals: 0,
    suffix: "M+",
    label: "Biological Data Points",
    detail: "Observations processed across our platforms.",
  },
  {
    value: 12,
    decimals: 0,
    suffix: "",
    label: "Active Research Areas",
    detail: "From molecular intelligence to translational research.",
  },
];