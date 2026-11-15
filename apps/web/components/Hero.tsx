"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-[#0A0F1E] px-4 pb-24 pt-24 text-center text-white">
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-sm font-semibold uppercase tracking-[0.3em] text-[#00E5FF]"
      >
        Global Tech Launchpad
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mx-auto mt-6 max-w-5xl text-6xl font-bold leading-[1.05] tracking-tight sm:text-8xl"
      >
        Become Job-Ready.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-8 max-w-4xl text-3xl font-medium leading-snug sm:text-4xl"
      >
        The World&rsquo;s Career Launch Platform for AI, Cloud &amp; Software
        Engineering
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mx-auto mt-8 max-w-4xl text-xl leading-relaxed text-white/80 sm:text-2xl"
      >
        Build skills. Create projects. Earn certifications. Get hired.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
      >
        <a
          href="/register"
          className="rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad]"
        >
          🚀 Start Free
        </a>
        <a
          href="#demo"
          className="rounded-2xl border border-white/70 px-10 py-4 text-lg font-semibold text-white hover:border-white"
        >
          ▶ Watch Demo
        </a>
      </motion.div>
    </section>
  );
}
