"use client";

import { motion } from "framer-motion";
import ProgressBar from "@/components/ProgressBar";

const PROJECTS = [
  {
    title: "AI Resume Reviewer",
    pct: 85,
    skills: "Python, RAG",
    github: "https://github.com/BIGCEE41",
  },
  {
    title: "ChatGPT Clone",
    pct: 15,
    skills: "Python, APIs",
    github: "https://github.com/BIGCEE41",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          My Projects
        </motion.h1>
        <p className="mt-3 text-white/60">
          Your portfolio — built on Launchpad, shown to employers.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {PROJECTS.map((p) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-xl font-bold">{p.title}</div>
              <div className="mt-1 text-sm text-white/60">{p.skills}</div>
              <div className="mt-4">
                <ProgressBar pct={p.pct} />
              </div>
              <div className="mt-1 text-sm text-white/60">{p.pct}% complete</div>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-sm text-[#00E5FF] underline"
              >
                GitHub
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/50">
          Share a new project on the{" "}
          <a href="/marketplace" className="text-[#00E5FF] underline">
            Project Marketplace
          </a>
          .
        </p>
      </div>
    </main>
  );
}
