"use client";

import { motion } from "framer-motion";

const CATEGORIES = [
  {
    icon: "🤖",
    name: "AI Engineering",
    topics: [
      "Python Foundations",
      "Generative AI",
      "Prompt Engineering",
      "LLM Fundamentals",
      "Transformers",
      "Embeddings",
      "Vector Databases",
      "RAG",
      "Agents",
      "Capstone",
    ],
  },
  {
    icon: "☁️",
    name: "Cloud Engineering",
    topics: [
      "Azure Fundamentals",
      "AWS Fundamentals",
      "Linux",
      "Networking",
      "Docker",
      "Kubernetes",
    ],
  },
  {
    icon: "💻",
    name: "Software Development",
    topics: ["Python", "APIs", "SQL", "Git", "React", "FastAPI"],
  },
];

export default function LearningPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Learning Paths
        </motion.h1>
        <p className="mt-3 text-white/60">
          Pick a track and start from zero.
        </p>

        <div className="mt-10 space-y-4">
          {CATEGORIES.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-center gap-3 text-2xl font-bold">
                <span>{c.icon}</span>
                <span>{c.name}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
