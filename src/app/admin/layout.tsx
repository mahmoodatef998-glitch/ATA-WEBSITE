import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

// Admin is per-request (session cookie), never cached, never indexed, and not in the sitemap.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { default: "ATA Admin", template: "%s · ATA Admin" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
};
export const viewport: Viewport = { themeColor: "#0b2545" };

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={inter.variable}>
      <body className="min-h-screen bg-surface antialiased">{children}</body>
    </html>
  );
}
