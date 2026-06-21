import { ProcessStep } from "../types";

export const PROCESS_SECTION = {
  badge: "Engineering Roadmap",
  title: "Our Development Process",
  subtitle: "We follow a disciplined, transparent, and step-by-step roadmap to build and deploy high-quality software."
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: "Discovery",
    description: "Deep dive workshops to understand requirements, technical specifications, business logic constraints, and strategic targets.",
    iconName: "Search"
  },
  {
    stepNumber: 2,
    title: "Planning",
    description: "Translating scope metrics into architectural specifications, wireframes, agile sprint plans, and concrete roadmaps.",
    iconName: "PenTool"
  },
  {
    stepNumber: 3,
    title: "UI/UX Design",
    description: "Drafting fully customized, high-fidelity responsive styling, fluid visual layouts, modern typography, and motion journeys.",
    iconName: "Palette"
  },
  {
    stepNumber: 4,
    title: "Development",
    description: "Writing pristine, performance-optimized, and typified components utilizing clean coding constructs and robust database backends.",
    iconName: "Code"
  },
  {
    stepNumber: 5,
    title: "Testing",
    description: "Unit testing, manual user interface verification, responsive stress-testing, and automated api performance analysis.",
    iconName: "GitPullRequest"
  },
  {
    stepNumber: 6,
    title: "Deployment",
    description: "Deploying code safely into cloud architectures under strict continuous integration guardrails alongside analytical tracking hooks.",
    iconName: "Rocket"
  }
];
