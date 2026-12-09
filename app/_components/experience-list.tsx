"use client";

import { motion } from "framer-motion";
import ExperienceCard from "./experience-card";

const experiences = [
  {
    id: "domain",
    dateRange: "2025 — Present",
    company: "Domain",
    title: "Senior Software Engineer",
    description:
      "Building and modernizing core SaaS products for Australian real estate agents (React/Next.js frontend, Java-to-TypeScript backend on PostgreSQL) while driving AI-assisted engineering workflows—reusable Claude Code skills, automated triage/QA/PR reviews, narrated agent review walkthroughs, Figma prototype sharing tools, and architecture reviews.",
    technologies: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Claude Code",
    ],
  },
  {
    id: "twoconnect",
    dateRange: "2024 — 2025",
    company: "Twoconnect – SmartCentral",
    title: "Software Engineer",
    description:
      "Owned backend architecture and led a critical stack migration from Ruby to Node.js for an Australian child care management platform, building compliant integrations with state education departments and guiding frontend teams.",
    technologies: [
      "TypeScript",
      "Node.js",
      "Ruby",
      "AWS",
      "React",
      "Next.js",
    ],
  },
  {
    id: "kroma",
    dateRange: "2022 — 2024",
    company: "Kroma Entertainment",
    title: "Senior Software Engineer",
    description:
      "Architected and launched a real-time audience interaction platform (live chat, polls, and Q&A) on AWS serverless technologies, solving real-time data distribution challenges and optimizing database performance under live-event load.",
    technologies: ["TypeScript", "React", "Node.js", "AWS", "Serverless"],
  },
  {
    id: "freelance-2021",
    dateRange: "2021",
    company: "Independent Consultant",
    title: "Full-Stack Developer",
    description:
      "Developed and enhanced core modules for a hotel management system tailored to the Japanese hospitality market, improving workflow reliability and system-level performance with TypeScript and containerized deployments.",
    technologies: ["TypeScript", "React", "Node.js", "Docker"],
  },
  {
    id: "ugrooop",
    dateRange: "2017 — 2020",
    company: "uGroop",
    title: "Full-Stack Developer",
    description:
      "Built and stabilized a full-stack travel and group-management platform serving schools and tour agencies, introducing GraphQL with AWS AppSync and Apollo Client alongside specialized Node.js productivity tools.",
    technologies: [
      "React",
      "Node.js",
      ".NET Core",
      "GraphQL",
      "AWS AppSync",
      "Apollo Client",
    ],
  },
  {
    id: "freelance-early",
    dateRange: "2014 — 2021",
    company: "Independent Projects",
    title: "Freelance Web & Mobile Developer",
    description:
      "Delivered full-stack web portals, websites, and React Native mobile apps alongside full-time roles—including Bakery Fair's barcode registration system, Manila Board of Realtors Inc., Student Missionary (Chi Alpha), Endeavor Philippines, and Ayala Liveable Cities.",
    technologies: ["Node.js", "React Native", "PHP", "WordPress"],
  },
  {
    id: "codesignate",
    dateRange: "2014 — 2016",
    company: "Codesignate",
    title: "Web Developer",
    description:
      "Built production web applications including RapplerX, a high-visibility Filipino publishing platform, and completed Solutions Architect training to align technical decisions with client goals.",
    technologies: ["React", "Node.js", "MySQL", "Redis"],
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

export default function ExperienceList() {
  return (
    <motion.div
      className="flex flex-col"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {experiences.map((experience) => (
        <motion.div key={experience.id} variants={itemVariants}>
          <ExperienceCard {...experience} />
        </motion.div>
      ))}
    </motion.div>
  );
}
