import type { Metadata } from "next";
import { Outfit, Reenie_Beanie } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const hand = Reenie_Beanie({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Cards to Study",
  description:
    "Upload your lecture notes or PDFs and get AI-generated flashcards, spaced repetition and an AI tutor — all in one place.",
  keywords: ["flashcards", "AI study", "revision", "university", "spaced repetition"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${outfit.variable} ${hand.variable}`}>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}