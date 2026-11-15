"use client";

import { motion } from "framer-motion";

export default function CertificateCard({
  level,
  name,
  certId,
  earned,
  dateEarned,
}: {
  level: string;
  name: string;
  certId: string;
  earned: boolean;
  dateEarned?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white"
    >
      <div className="text-sm text-[#00E5FF]">{level}</div>
      <div className="mt-1 text-xl font-bold">{name}</div>
      <div className="mt-3 space-y-1 text-sm text-white/70">
        <p>Certificate ID: {certId}</p>
        {earned ? (
          <p>Date earned: {dateEarned}</p>
        ) : (
          <p className="text-white/50">Not earned yet — finish the track to earn it.</p>
        )}
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        <a href="/certificates/verify" className="text-[#00E5FF] underline">
          Verify
        </a>
        {earned && (
          <span className="text-white/60">Download PDF available on your certificate</span>
        )}
      </div>
    </motion.div>
  );
}
