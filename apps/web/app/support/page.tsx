"use client";

import { useState } from "react";

// Support Center — submit a ticket. Saved locally until the API is
// running; the founder answers tickets from the Admin Command Center.
export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST /support-tickets when the API is running.
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold">Support Center</h1>
        <p className="mt-3 text-white/60">
          Stuck on a lesson, a payment, or your Career Twin? Send a ticket —
          the founder answers every one.
        </p>
        {sent ? (
          <p className="mt-8 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 p-6">
            Ticket saved. The founder will reply from the Admin Command Center.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What happened? What were you trying to do?"
              required
              rows={6}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0078D4] px-6 py-3 font-semibold text-white"
            >
              Send ticket
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
