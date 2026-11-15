"use client";

import { useState } from "react";
import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import { motion } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
);

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Logged in. Welcome back!");
      } else {
        setMessage(data.detail ?? "Login failed. Check your email and password.");
      }
    } catch {
      setMessage("Could not reach the API. Is apps/api running on http://localhost:8000?");
    } finally {
      setLoading(false);
    }
  }

  // Clerk mode: email + Google + GitHub + Microsoft, with forgot password built in.
  if (clerkConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4 py-12">
        <SignIn routing="hash" />
      </main>
    );
  }

  // Demo mode: local API auth until Clerk keys are set.
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md"
      >
        <h1 className="text-4xl font-bold">Login</h1>
        <p className="mt-2 text-white/60">Welcome back to Global Tech Launchpad.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            aria-label="Email"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            aria-label="Password"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
          >
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-white/80">{message}</p>}
        <p className="mt-6 text-sm text-white/60">
          <Link href="/forgot-password" className="text-white underline">
            Forgot password?
          </Link>
        </p>
        <p className="mt-2 text-sm text-white/60">
          No account yet?{" "}
          <Link href="/register" className="text-white underline">
            Register
          </Link>
        </p>
        <p className="mt-6 text-xs text-white/40">
          Demo auth — set Clerk keys in .env.local to enable Google, GitHub and
          Microsoft login.
        </p>
      </motion.div>
    </main>
  );
}
