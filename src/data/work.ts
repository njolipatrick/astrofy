import type { Step } from "../components/Flow.astro";

export interface Project {
  // versions.ts uses this to choose the home page projects. /work shows all of them.
  id: string;
  title: string;
  where: string;
  // Matches an id in experience.ts, so the project can link to its place in the timeline.
  timeline: string;
  problem: string;
  built: string;
  result: string;
  flows: Step[][];
  note?: string;
}

export const projects: Project[] = [
  {
    id: "compliance",
    title: "Compliance onboarding",
    where: "Duplo",
    timeline: "duplo",
    problem: "Businesses must be checked before they can bank, and each check has to be provable later.",
    built: "A multi-step flow with document validation, role-based access and audit trails. I led the engineering.",
    result: "Faster onboarding and fewer manual steps.",
    flows: [[{ label: "Business applies" }, { label: "Documents validated", mine: true }, { label: "Role-based review", mine: true }, { label: "Approved" }]],
    note: "Audit trail records every step",
  },
  {
    id: "notifications",
    title: "Event-driven notifications",
    where: "Duplo",
    timeline: "duplo",
    problem: "Messages went out over several channels and some failed.",
    built: "One event-driven service for email, Slack and in-app messages.",
    result: "More accurate messages and fewer failures.",
    flows: [[{ label: "Product event" }, { label: "Notification service", mine: true }, { label: ["Email", "Slack", "In-app"] }]],
  },
  {
    id: "my-money-decisions",
    title: "My Money Decisions",
    where: "My own product, in development",
    timeline: "my-money-decisions",
    problem: "AI can explain an investment well and still get the numbers wrong.",
    built: "Hybrid search finds the source, AI explains it, and plain code does every calculation.",
    result: "Financial figures never depend on an AI model.",
    flows: [
      [{ label: "Investor asks" }, { label: "Hybrid search", mine: true }, { label: "AI writes answer" }],
      [{ label: "Figures needed" }, { label: "Plain code calculates", mine: true }, { label: "Exact number" }],
    ],
  },
  {
    id: "ab-testing",
    title: "A/B testing for onboarding",
    where: "Duplo",
    timeline: "duplo",
    problem: "Product and growth teams needed to see which onboarding changes turned signups into active users.",
    built: "An experiment tracking framework inside the onboarding flow.",
    result: "Teams can see signup-to-activation conversion and decide from data.",
    flows: [[{ label: "New signup" }, { label: "Experiment tracking", mine: true }, { label: ["Version A", "Version B"] }]],
  },
  {
    id: "health-records",
    title: "Health record migration",
    where: "My Medical Bank",
    timeline: "my-medical-bank",
    problem: "Existing users had to move to a newly built health record system.",
    built: "A database migration strategy for the move to the new system.",
    result: "100% of existing users moved without data loss.",
    flows: [[{ label: "Existing users" }, { label: "Migration", mine: true }, { label: "New health record system" }]],
  },
  {
    id: "financial-api",
    title: "Financial infrastructure API",
    where: "Revent Technologies",
    timeline: "revent",
    problem: "A client's internal financial infrastructure needed to be faster and more reliable.",
    built: "A new API, and a database system that sped up data processing by 50%.",
    result: "Speed and reliability improved by 60%.",
    flows: [[{ label: "Internal tools" }, { label: "New API", mine: true }, { label: "New database", mine: true }]],
  },
  {
    id: "bulk-import",
    title: "Bulk import from Excel",
    where: "Beezop Technologies",
    timeline: "beezop",
    problem: "Users needed to bring many documents into the platform at once.",
    built: "An import feature that takes Excel files as input.",
    result: "Helped drive adoption of the software.",
    flows: [[{ label: "Excel file" }, { label: "Bulk import", mine: true }, { label: "Documents in the platform" }]],
  },
];
