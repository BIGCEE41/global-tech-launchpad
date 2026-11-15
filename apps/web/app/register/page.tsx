"use client";

import { useState } from "react";
import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import { motion } from "framer-motion";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
);

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          email,
          password,
          country,
          experience_level: experienceLevel,
          hours_per_week: hoursPerWeek === "" ? null : Number(hoursPerWeek),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Account created. You can now log in.");
      } else {
        setMessage(data.detail ?? "Registration failed. Try a different email.");
      }
    } catch {
      setMessage("Could not reach the API. Is apps/api running on http://localhost:8000?");
    } finally {
      setLoading(false);
    }
  }

  // Clerk mode: email + Google + GitHub + Microsoft sign up.
  if (clerkConfigured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0A0F1E] px-4 py-12">
        <SignUp routing="hash" />
      </main>
    );
  }

  // Demo mode: local API registration until Clerk keys are set.
  return (
    <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md"
      >
        <h1 className="text-4xl font-bold">Register</h1>
        <p className="mt-2 text-white/60">Create your free Launchpad account.</p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First name"
              aria-label="First name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
            <input
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last name"
              aria-label="Last name"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
          </div>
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
          <input
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
            aria-label="Country"
            className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
          />
          <div className="grid grid-cols-2 gap-4">
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              aria-label="Experience level"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white outline-none focus:border-[#0078D4] [&>option]:text-black"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <input
              type="number"
              min={1}
              max={80}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
              placeholder="Hours per week"
              aria-label="Hours available per week"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Register"}
          </button>
        </form>
        {message && <p className="mt-4 text-sm text-white/80">{message}</p>}
        <p className="mt-6 text-sm text-white/60">
          Already have an account?{" "}
          <Link href="/login" className="text-white underline">
            Login
          </Link>
        </p>
        <p className="mt-6 text-xs text-white/40">
          Demo auth — set Clerk keys in .env.local to enable Google, GitHub and
          Microsoft sign up.
        </p>
      </motion.div>
    </main>
  );
}
