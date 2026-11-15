"use client";

import { motion } from "framer-motion";
import InterviewSimulator from "@/components/InterviewSimulator";

const TYPES = [
  { name: "AI Engineering", topics: "Python, LLMs, Prompt Engineering, Transformers, RAG, Vector Databases" },
  { name: "Cloud Engineering", topics: "Azure, AWS, Linux, Networking, Kubernetes, Terraform" },
  { name: "Software Development", topics: "JavaScript, React, API Design, SQL, System Design" },
];

export default function InterviewCoachPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-4xl font-bold sm:text-5xl">
          AI Interview Coach™
        </motion.h1>
        <p className="mt-3 text-white/60">
          Realistic technical and behavioral interview practice. Answer, get
          scored on communication, technical accuracy, problem solving and
          confidence — and see exactly what to improve.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {TYPES.map((t) => (
            <div key={t.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="font-bold">{t.name}</div>
              <p className="mt-1 text-sm text-white/60">{t.topics}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <InterviewSimulator />
        </div>

        <p className="mt-6 text-sm text-white/40">
          Voice interviews are a future version — mock interviews here are
          text-based for now.
        </p>
      </div>
    </main>
  );
}
