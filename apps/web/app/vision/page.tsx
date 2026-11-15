"use client";

import { motion } from "framer-motion";
import VisionSimulator from "@/components/VisionSimulator";

export default function VisionPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Future Vision Simulator™
        </motion.h1>
        <p className="mt-3 text-white/60">
          See your journey from where you are today to where you could be in
          24 months.
        </p>
        <div className="mt-10">
          <VisionSimulator />
        </div>
      </div>
    </main>
  );
}
