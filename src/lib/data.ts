/**
 * Single source of truth for all portfolio content.
 * Edit this file to make the site yours — components read from here.
 */
import {
  Mail,
  Code2,
  Cloud,
  Palette,
  ShieldCheck,
  Zap,
  Award,
  Layers,
  GaugeCircle,
  GitBranch,
  Boxes,
  LayoutDashboard,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/icons/brand";

/** Any component that renders an icon from a `className`. */
export type IconType = React.ComponentType<{ className?: string }>;

export const profile = {
  name: "Prem Gupta",
  firstName: "Prem",
  role: "SDE II — Frontend Engineer",
  company: "Jarvis Technology & Strategy Consulting",
  companyFull: "Jarvis Technology & Strategy Consulting Pvt. Ltd.",
  headline:
    "I engineer scalable, high-performance web applications for enterprise products — with a focus on clean frontend architecture and delightful user experiences.",
  location: "Bengaluru, India",
  email: "prem.gupta7474@gmail.com",
  resumeUrl: "/resume.pdf",
  bio: "Frontend-focused software engineer building enterprise-grade web applications at scale. I care about clean architecture, typed contracts, performance budgets, and interfaces that feel effortless. My work sits where product thinking meets engineering rigor — turning complex requirements into maintainable, production-ready systems.",
  stats: [
    { label: "Years Experience", value: 4, suffix: "+" },
    { label: "Products Shipped", value: 15, suffix: "+" },
    { label: "Avg Lighthouse", value: 98, suffix: "" },
    { label: "Components Built", value: 300, suffix: "+" },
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
  { label: "Highlights", href: "#highlights" },
  { label: "Projects", href: "#projects" },
  { label: "Expertise", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export type EngineeringHighlight = {
  title: string;
  body: string;
  icon: IconType;
};

/** Professional achievements — the credibility layer for recruiters. */
export const engineeringHighlights: EngineeringHighlight[] = [
  {
    title: "Enterprise Dashboards",
    body: "Architected data-dense analytics and admin dashboards used across enterprise product modules.",
    icon: LayoutDashboard,
  },
  {
    title: "Performance Optimization",
    body: "Lifted Core Web Vitals to 95+ through code-splitting, memoization, and strict asset budgets.",
    icon: GaugeCircle,
  },
  {
    title: "Design Systems",
    body: "Built 40+ accessible components and a design-token pipeline adopted across multiple teams.",
    icon: Boxes,
  },
  {
    title: "Frontend Architecture",
    body: "Modular, typed React & Next.js foundations that cut feature lead time by roughly 35%.",
    icon: GitBranch,
  },
  {
    title: "State & Data Layer",
    body: "Standardized Redux Toolkit and React Query, removing a class of caching and race bugs.",
    icon: Layers,
  },
  {
    title: "Engineering Standards",
    body: "Owned code-review, testing, and TypeScript practices; mentored engineers on quality.",
    icon: ShieldCheck,
  },
];

/** A single technology in the interactive matrix — rich enough to power a detail panel. */
export type Tech = {
  name: string;
  category: string;
  level: number; // capability 0–100
  years: number;
  summary: string;
  production: string; // real-world / enterprise usage
  strengths: string[];
  related: string[]; // other tech names
};

export type TechDomain = {
  title: string;
  icon: IconType;
  techs: Tech[];
};

/**
 * The "Technical Matrix" — engineering domains, each grouping the
 * technologies I use in production, with the context to back them up.
 */
export const techDomains: TechDomain[] = [
  {
    title: "Core Frontend",
    icon: Code2,
    techs: [
      {
        name: "React",
        category: "Core Frontend",
        level: 96,
        years: 4,
        summary:
          "My primary tool for building enterprise UIs — component-driven, composable, and performance-aware.",
        production:
          "Powers the analytics dashboards and product modules I own at Jarvis, serving enterprise users daily.",
        strengths: [
          "Feature-first, scalable component architecture",
          "Render performance — memoization & code-splitting",
          "Reusable component libraries adopted across teams",
        ],
        related: ["Next.js", "TypeScript", "Redux Toolkit"],
      },
      {
        name: "Next.js",
        category: "Core Frontend",
        level: 93,
        years: 3,
        summary:
          "The framework I reach for when SEO, routing, and streaming server rendering matter.",
        production:
          "Used for content platforms and dashboards needing SSR, edge caching, and fast first paint.",
        strengths: [
          "App Router, server components & streaming SSR",
          "Image / font optimization and asset budgets",
          "Route-level performance and caching strategy",
        ],
        related: ["React", "TypeScript", "React Query"],
      },
      {
        name: "TypeScript",
        category: "Core Frontend",
        level: 92,
        years: 4,
        summary:
          "Non-negotiable on any codebase I own — typed contracts keep large teams moving safely.",
        production:
          "Strictly typed across every app I ship, from shared libraries to feature modules.",
        strengths: [
          "Strict typing & reusable generic interfaces",
          "Type-safe API and state contracts",
          "Confidence at scale in large codebases",
        ],
        related: ["React", "Redux Toolkit", "React Query"],
      },
      {
        name: "JavaScript",
        category: "Core Frontend",
        level: 95,
        years: 5,
        summary:
          "Deep fluency in modern ES — the foundation under every framework I use.",
        production:
          "Async patterns, closures, and the event loop applied daily to real-world UI problems.",
        strengths: [
          "Modern ES2023+ language features",
          "Async / concurrency & the event loop",
          "Browser APIs and DOM performance",
        ],
        related: ["TypeScript", "React", "Vite"],
      },
    ],
  },
  {
    title: "State & Data",
    icon: Layers,
    techs: [
      {
        name: "Redux Toolkit",
        category: "State & Data",
        level: 92,
        years: 3,
        summary:
          "My default for predictable global state in complex, data-dense applications.",
        production:
          "Runs the global state layer of multi-module enterprise dashboards.",
        strengths: [
          "Normalized global state architecture",
          "Async flows with thunks & RTK Query",
          "Complex dashboard state management",
        ],
        related: ["React", "TypeScript", "React Query"],
      },
      {
        name: "React Query",
        category: "State & Data",
        level: 90,
        years: 3,
        summary:
          "Server-state done right — caching, background sync, and optimistic updates without the boilerplate.",
        production:
          "Standardized data-fetching across teams, removing a class of caching and race-condition bugs.",
        strengths: [
          "Cache design & invalidation strategy",
          "Optimistic updates and background refetch",
          "Pagination & infinite data at scale",
        ],
        related: ["React", "Next.js", "REST / GraphQL"],
      },
      {
        name: "Zustand",
        category: "State & Data",
        level: 86,
        years: 2,
        summary:
          "Lightweight client state for cases where Redux would be overkill.",
        production:
          "Drives local UI and real-time client state in collaborative interfaces.",
        strengths: [
          "Minimal, boilerplate-free store design",
          "Selective subscriptions for render perf",
          "Great fit for real-time / ephemeral state",
        ],
        related: ["React", "TypeScript"],
      },
      {
        name: "REST / GraphQL",
        category: "State & Data",
        level: 88,
        years: 4,
        summary:
          "Comfortable designing and consuming both — chosen to fit the product, not the hype.",
        production:
          "Integrated dozens of production APIs with typed clients and resilient error handling.",
        strengths: [
          "Typed API clients & schema-driven contracts",
          "Error, retry & loading-state modeling",
          "Efficient querying and payload shaping",
        ],
        related: ["React Query", "TypeScript"],
      },
    ],
  },
  {
    title: "UI Engineering",
    icon: Palette,
    techs: [
      {
        name: "Tailwind CSS",
        category: "UI Engineering",
        level: 95,
        years: 3,
        summary:
          "My styling engine of choice — design tokens and utility composition that scale cleanly.",
        production:
          "Backs the design systems and product UIs I build, keeping styling consistent across teams.",
        strengths: [
          "Token-driven theming (light / dark)",
          "Composable, maintainable utility patterns",
          "Zero-runtime, performant styling",
        ],
        related: ["Design Systems", "Motion", "React"],
      },
      {
        name: "Design Systems",
        category: "UI Engineering",
        level: 90,
        years: 3,
        summary:
          "I build the shared UI foundation — tokens, primitives, and documented components.",
        production:
          "Authored a 40+ component library and token pipeline adopted across multiple product teams.",
        strengths: [
          "Design tokens & themeable primitives",
          "Accessible, documented components (Storybook)",
          "Cross-team adoption & governance",
        ],
        related: ["Tailwind CSS", "Accessibility", "React"],
      },
      {
        name: "Motion",
        category: "UI Engineering",
        level: 87,
        years: 3,
        summary:
          "Elegant, purposeful animation — motion that guides attention without hurting performance.",
        production:
          "Micro-interactions and page transitions across marketing sites and product surfaces.",
        strengths: [
          "GPU-accelerated transforms & springs",
          "Scroll-driven and staggered reveals",
          "Reduced-motion accessibility",
        ],
        related: ["Tailwind CSS", "React"],
      },
      {
        name: "Accessibility",
        category: "UI Engineering",
        level: 85,
        years: 4,
        summary:
          "Accessibility is engineering quality — I build for keyboards, screen readers, and everyone.",
        production:
          "Shipped WCAG-AA compliant components with full keyboard and screen-reader support.",
        strengths: [
          "Semantic HTML & ARIA where needed",
          "Keyboard navigation & focus management",
          "Color contrast & reduced-motion support",
        ],
        related: ["Design Systems", "React"],
      },
    ],
  },
  {
    title: "Quality & Tooling",
    icon: GitBranch,
    techs: [
      {
        name: "Performance",
        category: "Quality & Tooling",
        level: 90,
        years: 4,
        summary:
          "I treat performance as a feature — measured, budgeted, and defended over time.",
        production:
          "Lifted Core Web Vitals to 95+ via code-splitting, memoization, and asset budgets.",
        strengths: [
          "Core Web Vitals & Lighthouse tuning",
          "Bundle analysis & code-splitting",
          "Runtime profiling & render optimization",
        ],
        related: ["React", "Next.js", "Vite"],
      },
      {
        name: "Testing",
        category: "Quality & Tooling",
        level: 84,
        years: 3,
        summary:
          "Confidence to ship — user-centric tests that document behavior, not implementation.",
        production:
          "Introduced testing culture and CI gates that cut regressions on critical flows.",
        strengths: [
          "Jest & React Testing Library",
          "User-behavior focused test design",
          "CI integration & coverage gates",
        ],
        related: ["TypeScript", "CI/CD"],
      },
      {
        name: "Vite",
        category: "Quality & Tooling",
        level: 82,
        years: 2,
        summary:
          "Fast, modern build tooling — instant dev feedback and lean production output.",
        production:
          "Standard dev/build setup for internal tools and component libraries.",
        strengths: [
          "Fast HMR dev experience",
          "Optimized production bundling",
          "Plugin config & module resolution",
        ],
        related: ["JavaScript", "TypeScript"],
      },
      {
        name: "CI/CD",
        category: "Quality & Tooling",
        level: 86,
        years: 3,
        summary:
          "Automation that makes shipping boring — in the best way.",
        production:
          "Set up pipelines that dropped release time from days to minutes.",
        strengths: [
          "Git-based workflows & code review",
          "Automated lint, test & build gates",
          "Preview deploys & release automation",
        ],
        related: ["Testing", "Performance"],
      },
    ],
  },
];

/** Flat lookup so the detail panel and related-chips can resolve any tech by name. */
export const techByName: Record<string, Tech> = Object.fromEntries(
  techDomains.flatMap((d) => d.techs).map((t) => [t.name, t]),
);

export const techStack = [
  "JavaScript", "TypeScript", "React", "Next.js", "Redux Toolkit", "React Query",
  "Tailwind", "Zustand", "GraphQL", "Motion", "Vite", "Jest",
  "Testing Library", "Storybook", "Node.js", "Git", "Figma", "Webpack",
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  description: string;
  highlights: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    role: "Software Development Engineer II — Frontend",
    company: "Jarvis Technology & Strategy Consulting",
    period: "2023 — Present",
    location: "Bengaluru, India",
    current: true,
    description:
      "Own frontend architecture for enterprise-scale web products, partnering with backend, product, design, and QA to ship production-ready applications.",
    highlights: [
      "Architected a modular React + Next.js frontend adopted across multiple product modules, cutting feature lead time by ~35%.",
      "Standardized data-fetching with React Query and state with Redux Toolkit, eliminating a class of caching and race-condition bugs.",
      "Drove Core Web Vitals work — code-splitting, memoization, and asset budgets — lifting Lighthouse performance to 95+.",
      "Built a reusable component library and design tokens, unifying UI across teams and speeding delivery.",
      "Mentored engineers on TypeScript, testing, and review practices; owned architecture and code-review standards.",
    ],
    tags: ["React", "Next.js", "TypeScript", "Redux Toolkit", "React Query", "Tailwind"],
  },
  {
    role: "Frontend Engineer",
    company: "Orbit Digital",
    period: "2021 — 2023",
    location: "Bengaluru, India",
    description:
      "Built and scaled customer-facing dashboards and web apps for SaaS products used by thousands of daily users.",
    highlights: [
      "Delivered a multi-tenant analytics dashboard with sub-second interactions on large datasets.",
      "Introduced CI/CD and automated testing, dropping release time from days to minutes.",
      "Shipped a shared component library adopted company-wide, reducing UI inconsistencies.",
    ],
    tags: ["React", "TypeScript", "Redux", "REST"],
  },
  {
    role: "Frontend Developer",
    company: "Pixelworks",
    period: "2020 — 2021",
    location: "Bengaluru, India",
    description:
      "Engineered performant, accessible interfaces for early-stage product teams.",
    highlights: [
      "Rebuilt legacy UIs into responsive React apps, improving Lighthouse scores to 95+.",
      "Implemented reusable, accessible components with a focus on keyboard and screen-reader support.",
    ],
    tags: ["React", "JavaScript", "SCSS", "Accessibility"],
  },
];

export type Project = {
  title: string;
  description: string;
  problem: string;
  contribution: string;
  metrics: string[];
  tags: string[];
  gradient: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  emoji: string;
};

export const projects: Project[] = [
  {
    title: "Enterprise Analytics Console",
    description:
      "A production analytics platform with live dashboards, custom funnels, and role-based access for enterprise teams.",
    problem:
      "Product teams needed self-serve insights over billions of events without waiting on data engineering.",
    contribution:
      "Led the frontend architecture — virtualized tables, React Query caching layer, and a chart system rendering sub-second on large datasets.",
    metrics: ["Sub-second queries", "Billions of events", "60% faster loads"],
    tags: ["Next.js", "TypeScript", "React Query", "Charts"],
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    emoji: "📊",
  },
  {
    title: "Design System & Component Library",
    description:
      "A themeable, accessible component library and design-token pipeline shared across multiple product teams.",
    problem:
      "Inconsistent UI and duplicated components were slowing delivery and fragmenting the product experience.",
    contribution:
      "Designed the token architecture, built 40+ accessible components with Storybook docs, and drove adoption across teams.",
    metrics: ["40+ components", "WCAG AA", "Adopted by 5 teams"],
    tags: ["React", "TypeScript", "Tailwind", "Storybook"],
    gradient: "from-cyan-500 via-blue-500 to-indigo-500",
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
    emoji: "🧩",
  },
  {
    title: "Real-time Collaboration Suite",
    description:
      "A collaborative workspace with presence, live cursors, and optimistic updates over WebSockets.",
    problem:
      "Users needed instant, conflict-free collaboration without jarring reloads or lost edits.",
    contribution:
      "Built the real-time client layer — optimistic state, reconnection handling, and presence indicators.",
    metrics: ["<100ms updates", "Zero lost edits", "Auto-reconnect"],
    tags: ["React", "WebSocket", "Zustand", "Node.js"],
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    liveUrl: "#",
    repoUrl: "#",
    emoji: "💬",
  },
  {
    title: "Performance-First Marketing Platform",
    description:
      "A content-driven marketing site framework with 98+ Lighthouse scores and an editor-friendly CMS integration.",
    problem:
      "Marketing needed to ship fast pages independently without regressing performance or SEO.",
    contribution:
      "Set up streaming SSR, image and font optimization, and a component model non-engineers could compose safely.",
    metrics: ["98+ Lighthouse", "Perfect SEO", "Editor-safe"],
    tags: ["Next.js", "TypeScript", "SSR", "SEO"],
    gradient: "from-orange-500 via-amber-500 to-yellow-500",
    liveUrl: "#",
    repoUrl: "#",
    emoji: "⚡",
  },
];

export type Service = {
  title: string;
  description: string;
  icon: IconType;
};

/** Engineering focus areas — how I add value on a product team. */
export const services: Service[] = [
  {
    title: "Frontend Architecture",
    description:
      "Modular, typed, scalable frontends — clear boundaries and contracts that stay maintainable as teams grow.",
    icon: Boxes,
  },
  {
    title: "Performance Engineering",
    description:
      "Core Web Vitals tuning, code-splitting, and profiling to keep enterprise apps fast under real-world load.",
    icon: GaugeCircle,
  },
  {
    title: "Design Systems & UI",
    description:
      "Reusable component libraries and design tokens that unify UI and accelerate delivery across teams.",
    icon: Palette,
  },
  {
    title: "State & Data Layer",
    description:
      "Predictable state with Redux Toolkit and robust server-state with React Query — no cache or race-condition surprises.",
    icon: Layers,
  },
  {
    title: "Web App Development",
    description:
      "Production-ready React & Next.js applications built for scale, accessibility, and long-term maintainability.",
    icon: Code2,
  },
  {
    title: "Quality & Collaboration",
    description:
      "Testing, code-review standards, and tight collaboration with product, design, backend, and QA.",
    icon: ShieldCheck,
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  icon: IconType;
};

export const certifications: Certification[] = [
  { title: "Meta Front-End Developer", issuer: "Meta", year: "2023", icon: Award },
  { title: "Advanced React", issuer: "Meta / Coursera", year: "2023", icon: Code2 },
  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2024", icon: Cloud },
  { title: "TypeScript Deep Dive", issuer: "Frontend Masters", year: "2023", icon: ShieldCheck },
  { title: "Web Performance Optimization", issuer: "Google", year: "2024", icon: Zap },
  { title: "Open Source Contributor", issuer: "React ecosystem", year: "Ongoing", icon: GithubIcon },
];