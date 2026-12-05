export type ProjectStatus =
  | "Active Research"
  | "In Development"
  | "Open Source"
  | "Experimental";

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  category: string;
  status: ProjectStatus;
  href: string;
  linkLabel: string;
}

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: "BS-01",
    name: "Agentic Reasoning Runtime",
    description:
      "Structured execution and verification primitives for multi-step language model workflows with deterministic state boundaries.",
    category: "Applied Research",
    status: "Active Research",
    href: "https://github.com/betascale",
    linkLabel: "GitHub",
  },
  {
    id: "BS-02",
    name: "Distributed Task Mesh",
    description:
      "Lightweight coordination layer for fault-tolerant background compute, durable queues, and observable service pipelines.",
    category: "Systems Engineering",
    status: "In Development",
    href: "https://github.com/betascale",
    linkLabel: "GitHub",
  },
  {
    id: "BS-03",
    name: "Schema-First API Kit",
    description:
      "End-to-end typed contract tooling for designing, validating, and evolving internal and public backend interfaces.",
    category: "Developer Tools",
    status: "Open Source",
    href: "https://github.com/betascale",
    linkLabel: "GitHub",
  },
  {
    id: "BS-04",
    name: "Evaluation Sandbox",
    description:
      "Reproducible harness for benchmarking prompt architectures, tool-use reliability, and latency-cost trade-offs.",
    category: "Innovation",
    status: "Experimental",
    href: "https://github.com/betascale",
    linkLabel: "GitHub",
  },
];
