"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Job = { title: string; company: string; location: string; link: string };

const KEY = "launchpad-jobs";

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setJobs(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  function postJob(e: React.FormEvent) {
    e.preventDefault();
    const t = title.trim();
    if (!t || !company.trim()) return;
    const job = { title: t, company: company.trim(), location: location.trim(), link: link.trim() };
    const next = [job, ...jobs];
    setJobs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setMessage("Job posted — it now shows on this board.");
    setTitle("");
    setCompany("");
    setLocation("");
    setLink("");
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Job Board
        </motion.h1>
        <p className="mt-3 text-white/60">
          Roles for Launchpad graduates — from employers who hire on skills,
          projects and Launchpad Scores.
        </p>

        <div className="mt-10 space-y-4">
          {jobs.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-white/80">
                No jobs posted yet. The board opens with the first employer
                posts — hiring partners can post below.
              </p>
            </div>
          )}
          {jobs.map((j, i) => (
            <div
              key={`${j.title}-${i}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-xl font-bold">{j.title}</div>
              <p className="mt-1 text-white/60">
                {j.company}
                {j.location ? ` · ${j.location}` : ""}
              </p>
              {j.link && (
                <a href={j.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm text-[#00E5FF] underline">
                  Apply
                </a>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={postJob}
          className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-xl font-bold">Post a job</h2>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Job title"
            aria-label="Job title"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
            aria-label="Company"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location (e.g. Remote, New York)"
            aria-label="Location"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Apply link"
            aria-label="Apply link"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad]"
          >
            Post job
          </button>
          {message && <p className="text-sm text-white/80">{message}</p>}
        </form>
      </div>
    </main>
  );
}
