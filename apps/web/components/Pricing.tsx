"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@clerk/nextjs";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const TIERS = [
  {
    name: "Free",
    price: "$0",
    period: "",
    features: [
      "Basic Career Twin",
      "1 resume analysis / month",
      "1 interview session / week",
      "First lessons of every path",
      "Progress dashboard",
      "Community access",
    ],
    cta: "Create free account",
    href: "/register",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: " / month",
    features: [
      "Unlimited Career Twin",
      "Unlimited resume analysis",
      "Unlimited interviews",
      "Roadmaps",
      "All learning paths, all lessons",
      "Certificates on completion",
    ],
    cta: "Upgrade to Pro",
    plan: "pro",
    highlight: true,
  },
  {
    name: "Elite",
    price: "$99",
    period: " / month",
    features: [
      "Everything in Pro",
      "Human coaching",
      "Resume reviews",
      "Portfolio reviews",
      "Premium mentorship",
      "Employer recruiting portal access",
    ],
    cta: "Upgrade to Elite",
    plan: "elite",
    highlight: false,
  },
  {
    name: "Lifetime",
    price: "$499",
    period: " one-time",
    features: [
      "Everything in Pro",
      "Pay once, keep it forever",
      "All future paths included",
    ],
    cta: "Get Lifetime",
    plan: "lifetime",
    highlight: false,
  },
];

export default function Pricing() {
  const { getToken } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function startCheckout(plan: string) {
    setLoading(plan);
    setMessage(null);
    const token = await getToken();
if (!token) { window.location.href = "/login"; return; }
    try {
      const res = await fetch(`${API_URL}/payments/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        // Test/demo mode: no Stripe key configured on the API.
        setMessage(data.message ?? "Checkout is in demo mode. Configure STRIPE_SECRET_KEY on the API to enable live checkout.");
      }
    } catch {
      setMessage("Could not reach the API. Is apps/api running on http://localhost:8000?");
    } finally {
      setLoading(null);
    }
  }

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="text-center text-3xl font-bold text-white">Simple pricing</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-white/60">
        Start free. Upgrade when you want the full pack, the AI Career Twin and certificates.
      </p>

      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className={`rounded-2xl border p-6 text-white ${
              t.highlight
                ? "border-[#0078D4] bg-[#0078D4]/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <p className="mt-2 text-3xl font-bold">
              {t.price}
              {t.period && (
                <span className="text-base font-normal text-white/60">{t.period}</span>
              )}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {t.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
            {t.plan ? (
              <button
                onClick={() => startCheckout(t.plan as string)}
                disabled={loading !== null}
                className="mt-6 w-full rounded-xl bg-[#0078D4] px-4 py-2 font-semibold text-white hover:bg-[#0063ad] disabled:opacity-50"
              >
                {loading === t.plan ? "Redirecting…" : t.cta}
              </button>
            ) : (
              <a
                href={t.href}
                className="mt-6 block rounded-xl border border-white/30 px-4 py-2 text-center font-semibold hover:border-white"
              >
                {t.cta}
              </a>
            )}
          </motion.div>
        ))}
      </div>

      {message && (
        <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-amber-300">
          {message}
        </p>
      )}
      <p className="mt-3 text-center text-xs text-white/40">
        Secure checkout via Stripe. Cancel anytime.
      </p>

      <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Premium Coaching</h3>
          <p className="mt-2 text-3xl font-bold">
            $199<span className="text-base font-normal text-white/60"> – $499</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>✓ Resume review</li>
            <li>✓ LinkedIn optimization</li>
            <li>✓ Interview preparation</li>
            <li>✓ Personalized career plan</li>
          </ul>
          <a
            href="/pricing"
            className="mt-6 block rounded-xl bg-[#0078D4] px-4 py-2 text-center font-semibold text-white hover:bg-[#0063ad]"
          >
            Book coaching
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Employer Recruiting Portal</h3>
          <p className="mt-2 text-3xl font-bold">
            $99<span className="text-base font-normal text-white/60"> – $999 / month</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>✓ View Launchpad Scores and portfolios</li>
            <li>✓ Hire certified graduates</li>
            <li>✓ $99 small / $299 growing / $999 enterprise</li>
          </ul>
          <a
            href="/pricing"
            className="mt-6 block rounded-xl bg-[#0078D4] px-4 py-2 text-center font-semibold text-white hover:bg-[#0063ad]"
          >
            Hire talent
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Corporate Training</h3>
          <p className="mt-2 text-3xl font-bold">
            $2,000<span className="text-base font-normal text-white/60">+</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>✓ Team learning paths</li>
            <li>✓ Progress reporting</li>
            <li>✓ Dedicated support</li>
          </ul>
          <a
            href="/pricing"
            className="mt-6 block rounded-xl bg-[#0078D4] px-4 py-2 text-center font-semibold text-white hover:bg-[#0063ad]"
          >
            Train your team
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Certification Exams</h3>
          <p className="mt-2 text-3xl font-bold">
            $49<span className="text-base font-normal text-white/60"> – $199</span>
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>✓ Proctored skills assessment</li>
            <li>✓ Branded certificate + QR verification</li>
            <li>✓ Public verification page</li>
          </ul>
          <a
            href="/certificates"
            className="mt-6 block rounded-xl bg-[#0078D4] px-4 py-2 text-center font-semibold text-white hover:bg-[#0063ad]"
          >
            View certifications
          </a>
        </div>
      </div>
    </section>
  );
}
