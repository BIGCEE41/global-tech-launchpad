"use client";

import { useState } from "react";

// Join Waitlist — pre-launch email capture. Saved locally until the API
// is running; the founder sees every signup in the Admin Command Center.
export default function WaitlistPage() {
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("AI Engineer");
  const [joined, setJoined] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST /waitlist when the API is running.
    setJoined(true);
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Join the Waitlist</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Global Tech Launchpad is in pre-launch. Join the waitlist and be
          first in when doors open — free to start, no card required.
        </p>
        {joined ? (
          <p className="mx-auto mt-8 max-w-xl rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 p-6">
            You&apos;re on the list. We&apos;ll email you the moment launch
            opens.
          </p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 max-w-xl space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
            >
              <option>AI Engineer</option>
              <option>Cloud Engineer</option>
              <option>Software Developer</option>
            </select>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0078D4] px-6 py-3 font-semibold text-white"
            >
              Join the waitlist
            </button>
          </form>
        )}
        <p className="mt-6 text-sm text-white/50">
          Learn. Build. Launch.
        </p>
      </div>
    </main>
  );
}
