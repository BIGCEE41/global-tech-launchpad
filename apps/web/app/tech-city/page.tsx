"use client";

import { motion } from "framer-motion";
import TechCity from "@/components/TechCity";

export default function TechCityPage() {
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Tech City™
        </motion.h1>
        <p className="mt-3 text-white/60">
          A futuristic virtual city. Each building is a career — and as you
          level up, the city expands.
        </p>
        <div className="mt-10">
          <TechCity />
        </div>
      </div>
    </main>
  );
}
