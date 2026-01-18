import "@/app/globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
// Clerk disabled for local dev - uncomment when you have real API keys
// import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SkillMatch - On-Site Services in 2 Hours",
  description: "Handyman, Tech Support & Mobile Mechanic — at your door within 2 hours. Upfront pricing, background-checked pros.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Wrap with <ClerkProvider> when you have real API keys
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
