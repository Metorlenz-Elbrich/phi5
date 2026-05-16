import {
  AppWindow,
  BadgeCheck,
  Brush,
  Fingerprint,
  Globe2,
  LayoutDashboard,
  PenTool,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export const services = [
  {
    title: "Websites",
    description: "Fast, expressive websites that give startups and businesses a sharper digital presence.",
    icon: Globe2,
    accent: "from-cyan-400 to-sky-500",
  },
  {
    title: "Web applications",
    description: "Custom platforms, portals and business tools built around real workflows.",
    icon: AppWindow,
    accent: "from-blue-400 to-cyan-300",
  },
  {
    title: "Mobile applications",
    description: "Premium mobile experiences with clean interaction patterns and practical feature depth.",
    icon: Smartphone,
    accent: "from-cyan-300 to-teal-300",
  },
  {
    title: "Branding",
    description: "Visual identity systems that make young companies feel more trusted and memorable.",
    icon: Brush,
    accent: "from-sky-400 to-indigo-400",
  },
  {
    title: "UI/UX design",
    description: "Interfaces shaped for clarity, conversion, confidence and everyday usability.",
    icon: PenTool,
    accent: "from-cyan-400 to-violet-400",
  },
  {
    title: "Cybersecurity",
    description: "Practical security reviews, hardening and safer foundations without enterprise coldness.",
    icon: ShieldCheck,
    accent: "from-emerald-300 to-cyan-400",
  },
  {
    title: "Digital transformation",
    description: "Strategy and implementation that turn scattered operations into connected digital systems.",
    icon: LayoutDashboard,
    accent: "from-blue-500 to-cyan-300",
  },
];

export const storySteps = [
  {
    eyebrow: "01 / Discover",
    title: "We listen for the real business pressure.",
    body: "The original PhiBrain promise was simple: help ambitious teams become more visible and work better. The upgraded process starts there, with a precise map of goals, audience, operations and constraints.",
  },
  {
    eyebrow: "02 / Shape",
    title: "Identity, interface and system logic move together.",
    body: "Branding, UI/UX and engineering decisions are treated as one product language, so the result feels coherent from first impression to final task completion.",
  },
  {
    eyebrow: "03 / Build",
    title: "Digital products are assembled with craft and discipline.",
    body: "Websites, web apps and mobile apps are developed with strong foundations, responsive behavior, performance care and the security basics teams need before launch.",
  },
  {
    eyebrow: "04 / Grow",
    title: "Launch becomes a stronger operating base.",
    body: "After delivery, the platform can evolve through analytics, content updates, new workflows, integrations and ongoing protection.",
  },
];

export const showcaseItems = [
  {
    title: "Startup visibility systems",
    category: "Website + Identity",
    description: "High-impact websites paired with brand direction, content structure and conversion-ready calls to action.",
    metric: "3x",
    label: "clearer launch presence",
  },
  {
    title: "Operations web apps",
    category: "Web Application",
    description: "Dashboards, internal tools, customer portals and admin systems that reduce repetitive manual work.",
    metric: "42%",
    label: "less task friction",
  },
  {
    title: "Mobile service platforms",
    category: "Mobile Application",
    description: "Mobile-first product flows designed for speed, confidence and repeat use.",
    metric: "24/7",
    label: "customer access",
  },
];

export const securityPillars = [
  { label: "Access hygiene", icon: Fingerprint },
  { label: "App hardening", icon: ShieldCheck },
  { label: "Launch checks", icon: BadgeCheck },
];
