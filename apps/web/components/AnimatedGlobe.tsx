"use client";

import { motion } from "framer-motion";

/** Stylized animated globe: gradient sphere with a rotating orbit ring. */
export default function AnimatedGlobe() {
  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center" aria-hidden="true">
      <div className="absolute h-48 w-48 rounded-full bg-[radial-gradient(circle_at_35%_30%,#0078D4_0%,#0A0F1E_65%)] shadow-[0_0_80px_rgba(0,120,212,0.45)]" />
      <motion.div
        className="absolute h-56 w-56 rounded-full border border-[#00E5FF]/40"
        style={{ transform: "rotateX(70deg)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute h-4 w-4 rounded-full bg-[#00E5FF]"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "0 7rem" }}
      />
      <div className="absolute h-48 w-48 rounded-full border border-white/10" />
      <div className="absolute h-48 w-24 rounded-full border border-white/10" />
    </div>
  );
}
