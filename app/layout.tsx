import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { profile } from "@/data/portfolio";
import "./globals.css";

const font = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.intro,
  openGraph: { title: profile.name, description: profile.intro, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
