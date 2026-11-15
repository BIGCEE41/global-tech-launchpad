import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Tech Launchpad — Launch Your Tech Career",
  description:
    "Learn Python, SQL, AI prompt engineering, web development and data skills from zero — with an AI Career Twin, certificates, and a global community.",
};

const clerkKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const body = (
    <body className="bg-[#0a0f1e] text-slate-100 antialiased">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </body>
  );

  return (
    <html lang="en">
      {clerkKey ? <ClerkProvider>{body}</ClerkProvider> : body}
    </html>
  );
}
