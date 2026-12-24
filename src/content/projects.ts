import type { StaticImageData } from "next/image";
import aldifestBanner from "./images/aldifest-banner.webp";
import aldifestCover from "./images/aldifest-cover.webp";
import energiaBanner from "./images/energia-rewards-banner.webp";
import energiaCover from "./images/energia-rewards-cover.webp";
import niyuktiBanner from "./images/niyukti-banner.webp";
import niyuktiCover from "./images/niyukti-cover.webp";
import pdcBanner from "./images/pdc-remote-care-banner.webp";
import pdcCover from "./images/pdc-remote-care-cover.webp";
import perceptionalBanner from "./images/perceptional-banner.webp";
import perceptionalCover from "./images/perceptional-cover.webp";
import iwosBanner from "./images/smart-iwos-banner.webp";
import iwosCover from "./images/smart-iwos-cover.webp";
import wendorBanner from "./images/wendor-banner.webp";
import wendorCover from "./images/wendor-cover.webp";

export interface Project {
  slug: string;
  title: string;
  /** One line, shown under the card and as the page's meta description. */
  summary: string;
  /** Who the work was for and in what capacity. */
  role: string;
  intro: string;
  highlights: string[];
  tech: string[];
  link?: { label: string; href: string };
  /** Page colours; `background` matches the cover artwork. */
  background: string;
  foreground: string;
  /** 3:4 artwork for the carousel. */
  cover: StaticImageData;
  /** Transparent artwork for the project page. */
  banner: StaticImageData;
}

/** Shown in this order in the carousel. */
export const projects: Project[] = [
  {
    slug: "smart-iwos",
    title: "smart IWOS",
    summary: "Maintenance management for industrial and facilities teams.",
    role: "Lead developer, freelance",
    intro:
      "A multi-tenant platform where maintenance teams track assets, plan preventive work and send jobs to technicians. I lead development across the web app, the mobile app, the API and the marketing site.",
    highlights: [
      "Work orders, preventive-maintenance scheduling, approvals and a client portal",
      "Role-based permissions, with each organisation's data kept separate",
      "Personal data encrypted at the application layer for GDPR and India's DPDP Act",
      "Unit tests and Playwright tests at phone, tablet and desktop widths on every push",
    ],
    tech: [
      "React",
      "TypeScript",
      "TanStack Router and Query",
      "React Native",
      "FastAPI",
      "PostgreSQL",
    ],
    link: { label: "Visit smartiwos.com", href: "https://www.smartiwos.com" },
    background: "#0d2540",
    foreground: "#ffffff",
    cover: iwosCover,
    banner: iwosBanner,
  },
  {
    slug: "energia-rewards",
    title: "Energia Rewards",
    summary: "The loyalty platform for customers of Irish utility Energia.",
    role: "Software engineer, RaftLabs",
    intro:
      "Energia moved its rewards programme from WordPress to a Next.js platform where customers claim offers and enter competitions. I work on both the customer site and the admin panel that runs it.",
    highlights: [
      "Campaign management and audience targeting for notifications",
      "An in-app Announcement Center, with engagement tracked per campaign",
      "An admin panel that automates the team's daily reward and account tasks",
    ],
    tech: ["Next.js", "TypeScript", "Hasura GraphQL", "Apollo Client", "shadcn/ui"],
    link: { label: "Visit Energia Rewards", href: "https://extra.energia.ie" },
    background: "#eadcf5",
    foreground: "#3b1560",
    cover: energiaCover,
    banner: energiaBanner,
  },
  {
    slug: "wendor",
    title: "Wendor",
    summary: "Bookings, contracts and payments for wedding vendors.",
    role: "Software engineer, RaftLabs",
    intro:
      "Wendor connects couples with wedding vendors, then gives vendors one place to run each booking from first enquiry to final payment. I build features across the vendor web app and the mobile app.",
    highlights: [
      "Booking workflows, contracts and invoices",
      "Real-time vendor chat, with a rich text editor that supports @mentions",
      "Deposit payments through open banking",
      "Developer contact for the client's QA: reproducing, fixing and re-testing defects",
    ],
    tech: ["React", "TypeScript", "GraphQL subscriptions", "Tiptap", "Tailwind CSS"],
    link: { label: "Visit wendorapp.com", href: "https://www.wendorapp.com" },
    background: "#2a3a39",
    foreground: "#ffffff",
    cover: wendorCover,
    banner: wendorBanner,
  },
  {
    slug: "pdc-remote-care",
    title: "PDC Remote Care",
    summary: "Remote patient monitoring for clinics and their patients.",
    role: "Software engineer, RaftLabs",
    intro:
      "PDC lets clinics follow patients' health readings from home instead of bringing them in for routine checks. I built the admin, provider and patient web apps over 226 merged pull requests.",
    highlights: [
      "Patient enrollment, care teams and device readings",
      "Role permissions for nursing, provider and admin staff",
      "Billing and activity logs",
      "Layouts that work on phones as well as clinic desktops",
    ],
    tech: ["React", "TypeScript"],
    link: {
      label: "Read the RaftLabs case study",
      href: "https://www.raftlabs.com/portfolio/app-for-remote-patient-monitoring",
    },
    background: "#d3ecf5",
    foreground: "#0f3d5c",
    cover: pdcCover,
    banner: pdcBanner,
  },
  {
    slug: "perceptional",
    title: "Perceptional",
    summary: "AI interviews by text, voice or phone call.",
    role: "Software engineer, RaftLabs",
    intro:
      "Perceptional replaces long surveys with interviews run by an AI, which adapts its questions to each answer. I built the interview interface that people type or talk to.",
    highlights: [
      "One chat interface that handles both text and live voice",
      "Voice sessions built on Vapi",
    ],
    tech: ["React", "TypeScript", "Vapi"],
    link: {
      label: "Read the RaftLabs case study",
      href: "https://www.raftlabs.com/portfolio/ai-phone-agents-for-voice-interviews",
    },
    background: "#cfe0d3",
    foreground: "#17352f",
    cover: perceptionalCover,
    banner: perceptionalBanner,
  },
  {
    slug: "niyukti",
    title: "Niyukti",
    summary: "An Android app that gathers government job listings.",
    role: "Personal project",
    intro:
      "Government jobs in India are announced on many separate sites. Niyukti collects listings from SSC, UPSC, the Railways, the Army and the National Career Service into one searchable feed.",
    highlights: [
      "Scrapers that run on a schedule and keep going when one source fails",
      "Search, with filters such as qualification",
      "Push notifications for new listings",
    ],
    tech: ["React Native", "Expo", "Supabase", "Python"],
    background: "#efd5a6",
    foreground: "#5a2a07",
    cover: niyuktiCover,
    banner: niyuktiBanner,
  },
  {
    slug: "aldifest",
    title: "Aldifest",
    summary: "Aldi Ireland's competition site for Electric Picnic 2023.",
    role: "Frontend developer, RaftLabs",
    intro:
      "Shoppers uploaded their Aldi receipts for a chance to win festival tickets. I rebuilt the site, front end and back end, with artwork that stretches and moves as you scroll.",
    highlights: [
      "Receipt upload and competition entry",
      "SVG text effects and artwork that reacts to mouse and scroll position",
      "More than 5,000 receipts from over 3,200 people",
    ],
    tech: ["Next.js", "React", "Ant Design", "GraphQL", "PostgreSQL"],
    link: {
      label: "Read the RaftLabs case study",
      href: "https://www.raftlabs.com/portfolio/receipts-and-rewards-web-app-for-customer-engagement",
    },
    background: "#3ac9f7",
    foreground: "#06234f",
    cover: aldifestCover,
    banner: aldifestBanner,
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
