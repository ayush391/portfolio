import type { StaticImageData } from "next/image";
import iwosLogo from "./images/iwos-logo.png";
import raftlabsLogo from "./images/raftlabs-logo.png";

export const SITE_URL = "https://ayush391.vercel.app";

export const profile = {
  firstName: "Ayush",
  lastName: "Kapoor",
  headline: "Frontend developer",
  bio: "I build web apps with React, Next.js and TypeScript. For the past three years that has meant loyalty platforms, healthcare tools and SaaS products, taken from Figma file to production.",
  location: "Jammu, India",
  email: "kapoorayush3911@gmail.com",
  resume: "/Ayush_Kapoor_Resume.pdf",
  github: "https://github.com/ayush391",
  linkedin: "https://www.linkedin.com/in/ayush-kapoor-69330a202/",
  leetcode: "https://leetcode.com/ayush391",
};

export interface Job {
  role: string;
  company: string;
  href?: string;
  logo?: StaticImageData;
  period: string;
  points: string[];
}

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "RaftLabs",
    href: "https://www.raftlabs.com",
    logo: raftlabsLogo,
    period: "Sep 2023 – Present",
    points: [
      "Cut server load on a loyalty platform with 400k+ users through Redis caching and server-side rendering.",
      "Set up the design system for a loyalty admin app: brand tokens, accessible components that pass WCAG AA, and a shared data table with server-side sorting, filters and export.",
      "Built campaign tools, notification targeting and an in-app Announcement Center for Irish loyalty apps.",
      "Doubled Core Web Vitals scores on the company website with code-splitting, lazy loading and image work.",
      "Introduced Playwright and Vitest, which brought production bugs down by about 25%.",
      "Closed security findings across several apps: security headers, rate-limited logins and server-side bot checks.",
    ],
  },
  {
    role: "Freelance Lead Developer",
    company: "smart IWOS",
    href: "https://www.smartiwos.com",
    logo: iwosLogo,
    period: "Mar 2026 – Present",
    points: [
      "Lead a maintenance-management SaaS across a React web app, a React Native app and a FastAPI and PostgreSQL backend, with 550+ merged pull requests.",
      "Shipped work orders, preventive-maintenance scheduling, a client portal, approvals and role-based permissions.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "RaftLabs",
    href: "https://www.raftlabs.com",
    logo: raftlabsLogo,
    period: "Mar 2023 – Sep 2023",
    points: [
      "Built a rewards web app and its admin panel in Next.js, Ant Design and Tailwind CSS on a Hasura GraphQL API.",
    ],
  },
  {
    role: "Freelance Developer",
    company: "JK Job Updates",
    period: "Sep 2022 – Mar 2023",
    points: [
      "Built an Android web-view app for local job news that passed 1,000 Play Store downloads.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL", "Python"],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Expo",
      "TanStack Router and Query",
      "Apollo Client",
      "Tailwind CSS",
      "shadcn/ui",
      "Ant Design",
    ],
  },
  {
    group: "Backend and APIs",
    items: ["GraphQL", "Hasura", "REST", "Node.js", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    group: "Testing and tools",
    items: ["Playwright", "Vitest", "Git", "GitHub Actions", "Vercel", "Figma"],
  },
];
