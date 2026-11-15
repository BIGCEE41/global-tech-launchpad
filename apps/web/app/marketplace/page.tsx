"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const SEED_PROJECTS = [
  {
    title: "AI Resume Reviewer",
    pct: 85,
    github: "https://github.com/BIGCEE41",
    demo: "",
    skills: "Python, RAG",
  },
  {
    title: "ChatGPT Clone",
    pct: 15,
    github: "https://github.com/BIGCEE41",
    demo: "",
    skills: "Python, APIs",
  },
];

type Project = (typeof SEED_PROJECTS)[number];

export default function MarketplacePage() {
  const [projects, setProjects] = useState<Project[]>(SEED_PROJECTS);
  const [title, setTitle] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [skills, setSkills] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function shareProject(e: React.FormEvent) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    setProjects((p) => [...p, { title: t, pct: 0, github, demo, skills }]);
    try {
      await fetch(`${API_URL}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: t, github_url: github, demo_url: demo, skills }),
      });
      setMessage("Project shared on the marketplace.");
    } catch {
      setMessage("Project shared here — the API is not running, so it is not saved to the server yet.");
    }
    setTitle("");
    setGithub("");
    setDemo("");
    setSkills("");
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Project Marketplace
        </motion.h1>
        <p className="mt-3 text-white/60">
          Build projects, share them, get feedback, and showcase your
          portfolio.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-xl font-bold">{p.title}</div>
              <div className="mt-2 text-sm text-white/60">{p.skills || "Skills not listed"}</div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#0078D4]"
                  style={{ width: `${p.pct}%` }}
                />
              </div>
              <div className="mt-1 text-sm text-white/60">{p.pct}% complete</div>
              <div className="mt-4 flex gap-4 text-sm">
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className="text-[#00E5FF] underline">
                    GitHub
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer" className="text-[#00E5FF] underline">
                    Live demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={shareProject}
          className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-xl font-bold">Share a project</h2>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project title"
            aria-label="Project title"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            placeholder="GitHub URL"
            aria-label="GitHub URL"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={demo}
            onChange={(e) => setDemo(e.target.value)}
            placeholder="Demo URL"
            aria-label="Demo URL"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Skills used (e.g. Python, RAG)"
            aria-label="Skills used"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad]"
          >
            Share project
          </button>
          {message && <p className="text-sm text-white/80">{message}</p>}
        </form>
      </div>
    </main>
  );
}
