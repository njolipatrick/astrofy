export interface Job {
  // Anchor on the home page timeline.
  id: string;
  role: string;
  company: string;
  dates: string;
  // One line for the home page. The CV page shows the points.
  summary: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    id: "duplo",
    role: "Senior Software Engineer (Contract)",
    company: "Duplo",
    dates: "Dec 2024 to now",
    summary:
      "Compliance onboarding, event-driven notifications and A/B testing for a business banking platform.",
    points: [
      "Led the engineering of a multi-step compliance onboarding system with role-based access, automated document validation and audit trails, giving faster onboarding and fewer manual interventions.",
      "Designed and built an event-driven notification system across email, Slack and in-app channels, improving accuracy and reducing notification failures.",
      "Built an A/B experiment tracking framework into user onboarding, so product and growth teams can see signup-to-activation conversion.",
      "Shipped Spend product features end to end with cross-functional teams, from database schema and API to deployment and monitoring.",
      "Added error handling and monitoring for critical financial operations.",
      "Established code review, documentation and deployment practices.",
    ],
  },
  {
    id: "my-medical-bank",
    role: "Backend Engineer",
    company: "My Medical Bank",
    dates: "Jun to Nov 2023",
    summary: "Moved 100% of existing users to a new health record system without data loss.",
    points: [
      "Designed the database migration that moved 100% of existing users to the new Public Health Record system without data loss.",
      "Built secure API endpoints for healthcare data.",
      "Deployed and managed the production and staging servers on AWS EC2.",
      "Worked with mobile and frontend engineers to deliver the product.",
    ],
  },
  {
    id: "revent",
    role: "Backend Engineer",
    company: "Revent Technologies",
    dates: "Oct 2022 to Jul 2023",
    summary:
      "Built an API that improved the speed and reliability of a client's financial infrastructure by 60%.",
    points: [
      "Designed and built a Node.js API that improved the speed and reliability of a client's internal financial infrastructure by 60%.",
      "Led the development of a MySQL database system that increased data processing speed by 50%.",
      "Reduced bugs and support tickets by 25% through regular code review.",
      "Wrote internal API documentation that raised frontend developer productivity by 50%.",
      "Introduced automated testing and continuous integration.",
    ],
  },
  {
    id: "beezop",
    role: "Junior Backend Engineer",
    company: "Beezop Technologies",
    dates: "Aug 2021 to Sep 2022",
    summary: "Rebuilt the notification service to carry every notification on the platform.",
    points: [
      "Overhauled the notification microservice to handle 100% of notifications across the platform.",
      "Built a REST API for the company's SaaS platform.",
      "Designed a bulk document import from Excel files, which helped drive software adoption.",
      "Integrated third-party APIs and platforms.",
    ],
  },
];

// Products built for organizations and business owners, outside the jobs above. The timeline and the CV both list them.
export const productProjects: { id: string; name: string; status?: string; summary: string }[] = [
  {
    id: "nre",
    name: "National Rights Exchange (NRE)",
    status: "Live",
    summary: "A Nigerian music rights platform that matches broadcast plays to songs and calculates royalties.",
  },
  {
    id: "lagos-jetski",
    name: "Lagos Jetski Riders",
    status: "Live",
    summary: "Ordering connected to the restaurant's till, notifications, and door security for a members' club, from installing and wiring the door readers to the software for member and guest access.",
  },
  {
    id: "padel-collective",
    name: "Padel Collective",
    summary: "Court booking, payments, waitlists and member wallets for a members' padel club in Abuja.",
  },
  {
    id: "my-money-decisions",
    name: "My Money Decisions",
    summary: "A financial education and AI insights platform for Nigerian retail investors.",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages and frameworks", items: ["Node.js", "NestJS", "TypeScript", "JavaScript", "Express.js", "PHP", "Laravel"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "TypeORM", "Prisma"] },
  { group: "Architecture", items: ["REST", "GraphQL", "gRPC", "WebSockets", "Microservices", "Event-driven systems", "Message queues", "Hardware integration"] },
  { group: "Cloud and delivery", items: ["AWS", "EC2", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Linux", "Jest"] },
  { group: "AI features", items: ["Retrieval-augmented generation (RAG)", "LLM integration", "Hybrid search"] },
];
