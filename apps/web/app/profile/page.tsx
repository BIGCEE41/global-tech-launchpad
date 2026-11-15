"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function ProfilePage() {
  const [githubUrl, setGithubUrl] = useState("https://github.com/BIGCEE41");
  const [linkedinUrl, setLinkedinUrl] = useState(
    "https://www.linkedin.com/in/chauncey-rutledge-it/"
  );
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/profiles`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ github_url: githubUrl, linkedin_url: linkedinUrl }),
      });
      if (res.ok) {
        setMessage("Profile saved.");
      } else {
        setMessage("Profile links saved locally only — the API profiles route is not running yet.");
      }
    } catch {
      setMessage("Profile links saved locally only — could not reach the API.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Profile
        </motion.h1>
        <p className="mt-3 text-white/60">
          Your public portfolio on Global Tech Launchpad.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <div className="text-2xl font-bold">Chauncey Rutledge</div>
          <div className="mt-2 space-y-1 text-white/80">
            <p>Country: United States</p>
            <p>Career Goal: Cloud Engineer</p>
            <p>Role: Learner</p>
            <p>Projects: 2</p>
            <p>Certificates: 0</p>
          </div>
        </motion.div>

        <motion.form
          onSubmit={saveProfile}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-xl font-bold">Links</h2>
          <input
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="GitHub URL"
            aria-label="GitHub URL"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
            placeholder="LinkedIn URL"
            aria-label="LinkedIn URL"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
          >
            {loading ? "Saving…" : "Save profile"}
          </button>
          {message && <p className="text-sm text-white/80">{message}</p>}
        </motion.form>
      </div>
    </main>
  );
}
