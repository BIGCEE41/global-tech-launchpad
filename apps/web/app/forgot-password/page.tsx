"use client";

import { useState } from "react";
import Link from "next/link";
import { useSignIn } from "@clerk/nextjs";
import { motion } from "framer-motion";

const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
);

export default function ForgotPasswordPage() {
  if (!clerkConfigured) {
    return (
      <main className="min-h-screen bg-[#0A0F1E] px-4 py-12 text-white">
        <div className="mx-auto max-w-md">
          <h1 className="text-4xl font-bold">Forgot password</h1>
          <p className="mt-4 text-white/60">
            Password reset needs Clerk configured. Add
            NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY to .env.local,
            then come back here.
          </p>
          <p className="mt-6 text-sm text-white/60">
            <Link href="/login" className="text-white underline">
              Back to login
            </Link>
          </p>
        </div>
      </main>
    );
  }

  return <ResetPasswordForm />;
}

function ResetPasswordForm() {
  const { signIn, isLoaded } = useSignIn();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"request" | "reset">("request");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function requestCode(e: React.FormEvent) {
    e.preventDefault();
    if (!isLoaded || !signIn) return;
    setLoading(true);
    setMessage(null);
    try {
      await signIn.create({ strategy: "reset_password_email_code", identifier: email });
      setStep("reset");
      setMessage("Reset code sent to your email.");
    } catch {
      setMessage("Could not send a reset code. Check the email and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function resetPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!isLoaded || !signIn) return;
    setLoading(true);
    setMessage(null);
    try {
      const result = await signIn.attemptFirstFactor({
        strategy: "reset_password_email_code",
        code,
        password: newPassword,
      });
      if (result.status === "complete") {
        setMessage("Password reset. You can now log in.");
      } else {
        setMessage("Reset did not complete. Try again.");
      }
    } catch {
      setMessage("Invalid code or password. Try again.");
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
        <h1 className="text-4xl font-bold">Forgot password</h1>
        <p className="mt-2 text-white/60">
          {step === "request"
            ? "Enter your email and we will send you a reset code."
            : "Enter the code from your email and choose a new password."}
        </p>
        {step === "request" ? (
          <form onSubmit={requestCode} className="mt-8 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              aria-label="Email"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
            >
              {loading ? "Sending…" : "Send reset code"}
            </button>
          </form>
        ) : (
          <form onSubmit={resetPassword} className="mt-8 space-y-4">
            <input
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Reset code"
              aria-label="Reset code"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              aria-label="New password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-white placeholder-white/40 outline-none focus:border-[#0078D4]"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#0078D4] px-10 py-4 text-lg font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
            >
              {loading ? "Resetting…" : "Reset password"}
            </button>
          </form>
        )}
        {message && <p className="mt-4 text-sm text-white/80">{message}</p>}
        <p className="mt-6 text-sm text-white/60">
          <Link href="/login" className="text-white underline">
            Back to login
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
