"use client";

import { motion } from "framer-motion";

const FEATURES = [
  {
    title: "AI Career Twin",
    body: "A personal AI coach that reviews your progress, finds your gaps, and builds your 90-day roadmap to job-ready.",
  },
  {
    title: "Guided Learning Paths",
    body: "Step-by-step paths from absolute zero — Python, SQL, web dev, data and AI — with short lessons and real projects.",
  },
  {
    title: "Certificates",
    body: "Earn a verifiable certificate when you finish a path. Share it on LinkedIn and attach it to applications.",
  },
  {
    title: "Learn in EN + PT",
    body: "Content in English and Portuguese, built for learners in Brazil, the US and everywhere in between.",
  },
  {
    title: "Progress Dashboard",
    body: "See exactly where you are, what's next, and how close you are to done — no guessing.",
  },
  {
    title: "Secure Payments",
    body: "Stripe checkout for Pro. Upgrade when you're ready, cancel anytime. No hidden fees.",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold">Everything you need to get hired</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
        One platform for learning, practice, proof and the job search.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
