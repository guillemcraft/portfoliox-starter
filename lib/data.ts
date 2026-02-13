// ============================================================
// PortfolioX Starter — Edit THIS FILE to customize your entire portfolio
// ============================================================

export const siteConfig = {
  name: "Alex Rivera",
  role: "Full-Stack Developer",
  tagline: "I build polished web experiences that users love.",
  bio: `I'm a full-stack developer with 5+ years of experience shipping products that
matter. I specialize in React, TypeScript, and Node.js — turning complex problems
into clean, performant interfaces. When I'm not coding, you'll find me writing
about web development or tinkering with open-source projects.`,
  avatar: "/images/avatar.svg",
  resumeUrl: "#",
  email: "hello@alexrivera.dev",
  location: "San Francisco, CA",
  // Set to true to use the /api/contact endpoint instead of mailto
  useApiRoute: false,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
};

export const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "GraphQL",
  "Docker",
  "AWS",
  "Figma",
];

export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "CloudSync",
    description:
      "A real-time file synchronization platform built with WebSockets and end-to-end encryption for teams.",
    image: "/images/project-1.svg",
    tags: ["Next.js", "WebSockets", "AWS S3"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "DevMetrics",
    description:
      "An analytics dashboard for engineering teams to track velocity, code quality, and deployment frequency.",
    image: "/images/project-2.svg",
    tags: ["React", "D3.js", "PostgreSQL"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "QuickInvoice",
    description:
      "A minimalist invoicing app for freelancers with automated reminders and Stripe integration.",
    image: "/images/project-3.svg",
    tags: ["TypeScript", "Stripe", "Node.js"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Lexicon",
    description:
      "An AI-powered writing assistant that helps developers craft better documentation and READMEs.",
    image: "/images/project-4.svg",
    tags: ["Python", "OpenAI", "React"],
    liveUrl: "#",
    repoUrl: "#",
  },
];
