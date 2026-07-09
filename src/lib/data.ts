/**
 * Single source of truth for all portfolio content.
 * Edit this file to make the site yours — components read from here.
 */
import {
  Mail,
  Code2,
  Server,
  Smartphone,
  Cloud,
  Palette,
  Database,
  Rocket,
  ShieldCheck,
  Zap,
  Award,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons/brand";

/** Any component that renders an icon from a `className`. */
export type IconType = React.ComponentType<{ className?: string }>;

export const profile = {
  name: "Prem Gupta",
  firstName: "Prem",
  role: "Full-Stack Developer",
  headline: "I build fast, delightful products for the web & mobile.",
  location: "Bengaluru, India",
  email: "prem.gupta7474@gmail.com",
  available: true,
  resumeUrl: "/resume.pdf",
  bio: "Full-stack engineer with a love for clean architecture, buttery-smooth interfaces, and shipping products that feel effortless. I turn ambiguous ideas into scalable systems — from pixel-perfect frontends to resilient backends.",
  stats: [
    { label: "Years Experience", value: 5, suffix: "+" },
    { label: "Projects Shipped", value: 40, suffix: "+" },
    { label: "Happy Clients", value: 25, suffix: "+" },
    { label: "GitHub Stars", value: 1.2, suffix: "k", decimals: 1 },
  ] as { label: string; value: number; suffix: string; decimals?: number }[],
};

export type SocialLink = { label: string; href: string; icon: IconType };

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/premjarvis", icon: GithubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/premgupta", icon: LinkedinIcon },
  { label: "Twitter", href: "https://twitter.com/premgupta", icon: XIcon },
  { label: "Email", href: "mailto:prem.gupta7474@gmail.com", icon: Mail },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export type SkillCategory = {
  title: string;
  icon: IconType;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: Code2,
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 94 },
      { name: "Motion / GSAP", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "PostgreSQL", level: 84 },
      { name: "GraphQL / REST", level: 88 },
      { name: "Redis", level: 78 },
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: [
      { name: "React Native", level: 88 },
      { name: "Expo", level: 85 },
      { name: "Native APIs", level: 74 },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    skills: [
      { name: "AWS", level: 82 },
      { name: "Docker", level: 80 },
      { name: "CI/CD", level: 83 },
      { name: "Vercel", level: 90 },
    ],
  },
];

export const techStack = [
  "TypeScript", "React", "Next.js", "Node.js", "React Native", "Tailwind",
  "PostgreSQL", "GraphQL", "Redis", "AWS", "Docker", "Prisma",
  "MongoDB", "Zustand", "Motion", "Vite", "Jest", "Figma",
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Senior Full-Stack Engineer",
    company: "Nebula Labs",
    period: "2023 — Present",
    location: "Remote",
    description:
      "Lead engineer on a multi-tenant SaaS platform serving 50k+ monthly users.",
    highlights: [
      "Cut initial load time by 62% via streaming SSR and edge caching.",
      "Designed a design-system used across 6 product teams.",
      "Mentored 4 engineers; owned architecture reviews.",
    ],
    tags: ["Next.js", "TypeScript", "AWS", "PostgreSQL"],
  },
  {
    role: "Full-Stack Developer",
    company: "Orbit Digital",
    period: "2021 — 2023",
    location: "Bengaluru, IN",
    description:
      "Built customer-facing web & mobile apps for fintech and e-commerce clients.",
    highlights: [
      "Shipped a React Native app to 100k+ downloads.",
      "Introduced CI/CD, dropping release time from days to minutes.",
      "Built reusable component library adopted company-wide.",
    ],
    tags: ["React Native", "Node.js", "GraphQL", "Docker"],
  },
  {
    role: "Frontend Developer",
    company: "Pixelworks Studio",
    period: "2020 — 2021",
    location: "Bengaluru, IN",
    description:
      "Crafted marketing sites and interactive experiences for agency clients.",
    highlights: [
      "Delivered 15+ award-worthy animated landing pages.",
      "Improved Lighthouse scores to 95+ across projects.",
    ],
    tags: ["React", "GSAP", "Figma", "SCSS"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  emoji: string;
};

export const projects: Project[] = [
  {
    title: "Poster Maker Studio",
    description:
      "Cross-platform design app with a canvas engine, template marketplace, and DynamoDB-backed admin panel. React Native + Node.",
    tags: ["React Native", "Node.js", "DynamoDB", "Canvas"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    emoji: "🎨",
  },
  {
    title: "Tech Vedha",
    description:
      "Enterprise learning platform with feature-first architecture, full auth module, Zustand + React Query state, and CSS Modules.",
    tags: ["React", "Vite", "Zustand", "React Query"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    emoji: "🚀",
  },
  {
    title: "Saral Comm",
    description:
      "Real-time communication suite with presence, typing indicators, and end-to-end encrypted messaging.",
    tags: ["Next.js", "WebSocket", "Redis", "Prisma"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    liveUrl: "#",
    repoUrl: "#",
    emoji: "💬",
  },
  {
    title: "Aurora Analytics",
    description:
      "Self-serve analytics dashboard with live charts, custom funnels, and sub-second query performance on billions of events.",
    tags: ["React", "D3", "ClickHouse", "GraphQL"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    liveUrl: "#",
    repoUrl: "#",
    emoji: "📊",
  },
];

export type Service = {
  title: string;
  description: string;
  icon: IconType;
};

export const services: Service[] = [
  {
    title: "Web Development",
    description:
      "Blazing-fast, SEO-friendly web apps with Next.js — from marketing sites to complex dashboards.",
    icon: Code2,
  },
  {
    title: "Mobile Apps",
    description:
      "Cross-platform iOS & Android apps with React Native that feel truly native.",
    icon: Smartphone,
  },
  {
    title: "Backend & APIs",
    description:
      "Scalable, secure APIs and data models built to handle real production load.",
    icon: Database,
  },
  {
    title: "UI/UX Engineering",
    description:
      "Design systems and pixel-perfect, accessible interfaces with delightful motion.",
    icon: Palette,
  },
  {
    title: "Cloud & DevOps",
    description:
      "CI/CD pipelines, containerization, and cloud infra that ships confidently.",
    icon: Cloud,
  },
  {
    title: "Performance Audits",
    description:
      "Core Web Vitals tuning and profiling to make slow apps feel instant.",
    icon: Zap,
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  icon: IconType;
};

export const certifications: Certification[] = [
  { title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024", icon: Cloud },
  { title: "Professional Cloud Developer", issuer: "Google Cloud", year: "2023", icon: Server },
  { title: "Meta Front-End Developer", issuer: "Meta", year: "2022", icon: Award },
  { title: "Certified Kubernetes App Dev", issuer: "CNCF", year: "2023", icon: ShieldCheck },
  { title: "Hackathon Winner — FinTech", issuer: "TechCrunch Disrupt", year: "2022", icon: Rocket },
  { title: "Open Source Contributor", issuer: "1.2k+ GitHub stars", year: "Ongoing", icon: GithubIcon },
];