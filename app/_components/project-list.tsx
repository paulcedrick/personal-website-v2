"use client";

import { motion } from "framer-motion";
import ProjectCard from "./project-card";

type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
};

const projects: Project[] = [
  {
    id: "openartifactd",
    title: "openartifactd",
    description:
      "A self-hosted artifact server for AI agents. Any agent or script publishes an HTML page over MCP or HTTP and gets back a private, versioned link that only people who can sign in can open. Untrusted pages are sandboxed on their own subdomain, and it runs as one Bun process with Postgres and local or S3 storage.",
    technologies: [
      "TypeScript",
      "Bun",
      "Hono",
      "TanStack Start",
      "PostgreSQL",
      "MCP",
    ],
    githubUrl: "https://github.com/paulcedrick/openartifactd",
    liveUrl: "https://paulcedrick.github.io/openartifactd/",
  },
  {
    id: "oxlint-plugin-boundaries",
    title: "oxlint-plugin-boundaries",
    description:
      "A resolver-less, config-driven Oxlint plugin (with ESLint v9 compatibility) that enforces architectural boundaries: declare which parts of a codebase may import which, and it flags every disallowed import across Bun, npm, pnpm, and Yarn monorepos or single-package apps with path aliases.",
    technologies: ["TypeScript", "Oxlint", "ESLint v9", "Oxc", "Bun"],
    githubUrl: "https://github.com/paulcedrick/oxlint-plugin-boundaries",
    liveUrl: "https://www.npmjs.com/package/oxlint-plugin-boundaries",
  },
  {
    id: "personal-website",
    title: "Personal Website",
    description:
      "My portfolio website built with Next.js, Tailwind CSS, and deployed with SST on AWS. Features a refined minimalist design with champagne gold accents.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "SST", "AWS"],
    githubUrl: "https://github.com/paulcedrick/personal-website-v2",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function ProjectList() {
  return (
    <motion.div
      className="flex flex-col gap-8"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {projects.map((project) => (
        <motion.div key={project.id} variants={itemVariants} className="pb-8 border-b border-border-subtle last:border-b-0 last:pb-0">
          <ProjectCard {...project} />
        </motion.div>
      ))}
    </motion.div>
  );
}
