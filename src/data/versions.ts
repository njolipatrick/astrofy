// The home page has one version per market. Each has its own address, so it can be shared on its own.
export interface Version {
  label: string;
  path: string;
  headline: string;
  intro: string;
  title: string;
  description: string;
  image: string;
  // Project ids from work.ts, in the order they are shown.
  featured: string[];
}

export const versions: Record<"saas" | "fintech", Version> = {
  saas: {
    label: "SaaS",
    path: "/",
    headline: "Senior software engineer for SaaS products.",
    intro:
      "I start with the business goal, then choose the technology that gets there. At Duplo, a business banking platform, I built A/B testing that shows which signups become active users, and one service for email, Slack and in-app messages. I work remotely from Lagos.",
    title: "Patrick Timothy Njoli - Senior Software Engineer for SaaS products",
    description:
      "Senior Software Engineer in Lagos. I start with the business goal, then choose the technology that gets there. Notifications, onboarding, A/B testing and AI features for SaaS products.",
    image: "/social.png",
    featured: ["notifications", "ab-testing", "my-money-decisions"],
  },
  fintech: {
    label: "Fintech",
    path: "/fintech",
    headline: "Senior software engineer for fintech products.",
    intro:
      "I start with the business goal, then choose the technology that gets there. At Duplo, a business banking platform, I led compliance onboarding, where mistakes cost money and audits are real. I work remotely from Lagos.",
    title: "Patrick Timothy Njoli - Senior Software Engineer for fintech products",
    description:
      "Senior Software Engineer in Lagos. I start with the business goal, then choose the technology that gets there. Compliance onboarding, financial APIs and AI features for fintech products.",
    image: "/social-fintech.png",
    featured: ["compliance", "financial-api", "my-money-decisions"],
  },
};
