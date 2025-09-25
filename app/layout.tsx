import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "Zen Level 10 Birthday 🎉",
  description: "Join Zen's 10th birthday Roblox party!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-purple-600 to-indigo-800 text-white min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
