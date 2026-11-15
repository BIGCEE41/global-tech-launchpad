"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CHANNELS = [
  { name: "AI Engineering", desc: "Models, prompts, RAG, agents — what you're building and learning." },
  { name: "Cloud Engineering", desc: "Azure, AWS, Linux, Docker, Kubernetes, Terraform." },
  { name: "Software Development", desc: "Python, SQL, APIs, React, FastAPI, system design." },
  { name: "Career Advice", desc: "Resumes, interviews, job search, salary questions." },
  { name: "Job Opportunities", desc: "Roles, referrals and hiring posts shared by the community." },
];

export default function CommunityPage() {
  const [channel, setChannel] = useState(CHANNELS[0].name);
  const [topic, setTopic] = useState("");
  const [posts, setPosts] = useState<{ channel: string; topic: string }[]>([]);

  function startDiscussion(e: React.FormEvent) {
    e.preventDefault();
    const t = topic.trim();
    if (!t) return;
    setPosts((p) => [{ channel, topic: t }, ...p]);
    setTopic("");
  }
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold sm:text-5xl"
        >
          Launchpad Community
        </motion.h1>
        <p className="mt-3 text-white/60">
          Learn together, stay engaged, and get hired together.
        </p>

        <div className="mt-10 space-y-4">
          {CHANNELS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="text-xl font-bold"># {c.name}</div>
              <p className="mt-1 text-white/60">{c.desc}</p>
            </motion.div>
          ))}
        </div>

        <form
          onSubmit={startDiscussion}
          className="mt-10 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-xl font-bold">Start a discussion</h2>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            aria-label="Channel"
            className="w-full rounded-2xl border border-white/10 bg-[#0A0F1E] px-6 py-4 text-white outline-none focus:border-[#0078D4]"
          >
            {CHANNELS.map((c) => (
              <option key={c.name} value={c.name}>
                # {c.name}
              </option>
            ))}
          </select>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What do you want to discuss?"
            aria-label="Discussion topic"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            className="rounded-2xl bg-[#0078D4] px-8 py-3 font-semibold text-white hover:bg-[#0063ad]"
          >
            Post discussion
          </button>
        </form>

        {posts.length > 0 && (
          <div className="mt-8 space-y-3">
            {posts.map((p, i) => (
              <div
                key={`${p.topic}-${i}`}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div className="text-sm text-[#00E5FF]"># {p.channel}</div>
                <div className="mt-1 font-semibold">{p.topic}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
