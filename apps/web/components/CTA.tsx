"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 text-center text-white">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold sm:text-4xl"
      >
        Learn. Build. Launch.
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-4 max-w-xl text-white/60"
      >
        Transform beginners into job-ready AI Engineers, Cloud Engineers, and
        Software Developers.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <a
          href="/register"
          className="rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad]"
        >
          Start Free
        </a>
        <a
          href="#demo"
          className="rounded-2xl border border-white/70 px-10 py-4 text-lg font-semibold text-white hover:border-white"
        >
          Watch Demo
        </a>
      </motion.div>
    </section>
  );
}
