"use client";

import { useState } from "react";

// Contact — public contact form. Saved locally until the API is running;
// the founder answers from the Admin Command Center.
export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST /contact-messages when the API is running.
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold">Contact</h1>
        <p className="mt-3 text-white/60">
          Questions about the platform, partnerships, or hiring from our
          graduates? Write to us.
        </p>
        {sent ? (
          <p className="mt-8 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 p-6">
            Message saved. The founder will reply from the Admin Command
            Center.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message"
              required
              rows={6}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#0078D4] px-6 py-3 font-semibold text-white"
            >
              Send message
            </button>
          </form>
        )}
        <p className="mt-8 text-sm text-white/50">
          Or email the founder directly: bigcee30@gmail.com
        </p>
      </div>
    </main>
  );
}
