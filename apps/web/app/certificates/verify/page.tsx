"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function VerifyCertificatePage() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    const c = code.trim();
    if (!c) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch(
        `${API_URL}/certificates/verify/${encodeURIComponent(c)}`
      );
      if (res.ok) {
        const data = await res.json();
        setResult(
          `Valid certificate — user ${data.user_id}, course ${data.course_id}, issued ${data.issued_at ?? "on record"}.`
        );
      } else {
        setResult("No certificate found for that code. Check the code and try again.");
      }
    } catch {
      setResult("Could not reach the API. Is apps/api running on http://localhost:8000?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md"
      >
        <h1 className="text-4xl font-bold">Verify a certificate</h1>
        <p className="mt-2 text-white/60">
          Enter the certificate code to check it is real. Every Launchpad
          certificate has a unique ID and a public verification page.
        </p>
        <form onSubmit={verify} className="mt-8 space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Certificate code"
            aria-label="Certificate code"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
          >
            {loading ? "Checking…" : "Verify"}
          </button>
        </form>
        {result && <p className="mt-4 text-sm text-white/80">{result}</p>}
      </motion.div>
    </main>
  );
}
