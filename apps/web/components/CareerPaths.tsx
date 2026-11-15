"use client";

import { motion } from "framer-motion";

export type LearningPath = {
  slug: string;
  title: string;
  tagline: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "All levels";
  language: string;
};

export const PATHS: LearningPath[] = [
  {
    slug: "python-from-zero",
    title: "Python from Zero",
    tagline: "Your first language. Variables, loops, functions and your first real programs.",
    lessons: 10,
    level: "Beginner",
    language: "PT-BR / EN",
  },
  {
    slug: "sql-foundations",
    title: "SQL Foundations",
    tagline: "Query real databases: SELECT, JOINs, aggregation and the bonus every analyst needs.",
    lessons: 8,
    level: "Beginner",
    language: "PT-BR / EN",
  },
  {
    slug: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    tagline: "Write prompts that work, build AI workflows, and review AI output like a pro.",
    lessons: 9,
    level: "All levels",
    language: "EN",
  },
  {
    slug: "web-dev",
    title: "Web Development",
    tagline: "HTML, CSS, JavaScript and React — ship your first live site, step by step.",
    lessons: 12,
    level: "Beginner",
    language: "EN",
  },
  {
    slug: "data-foundations",
    title: "Data Foundations",
    tagline: "Spreadsheets to Python to dashboards: read data, clean it, and tell its story.",
    lessons: 8,
    level: "Intermediate",
    language: "EN",
  },
  {
    slug: "career-prep",
    title: "Career Prep",
    tagline: "Résumé, LinkedIn, portfolio and interview practice — the last mile to hired.",
    lessons: 6,
    level: "All levels",
    language: "EN / PT-BR",
  },
];

export default function CareerPaths() {
  return (
    <section id="paths" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold">Learning paths</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
        Pick a path, finish it, earn the certificate. Six paths in v1.0.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PATHS.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-medium text-emerald-300">
                {p.level}
              </span>
              <span className="text-slate-400">{p.language}</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{p.tagline}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-slate-400">{p.lessons} lessons</span>
              <a
                href={`/paths/${p.slug}`}
                className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
              >
                Start path →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
