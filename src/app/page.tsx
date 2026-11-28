"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  Zap,
  RotateCcw,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";
import ProductDemo from "@/components/landing/ProductDemo";

const EASE = [0.23, 1, 0.32, 1] as const;

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, ease: EASE, delay },
});

const steps = [
  { icon: FileText, step: "01", title: "Upload", desc: "Any PDF — lecture slides, textbook chapters, past papers.", chip: "bg-coral-soft", ic: "text-coral-deep" },
  { icon: Zap, step: "02", title: "Generate", desc: "Every page is read and turned into targeted flashcards.", chip: "bg-sage", ic: "text-sage-deep" },
  { icon: RotateCcw, step: "03", title: "Study", desc: "Cards come back at the right moment via spaced repetition.", chip: "bg-lavender", ic: "text-lavender-deep" },
  { icon: MessageSquare, step: "04", title: "Ask", desc: "The AI tutor explains anything until it makes sense.", chip: "bg-coral-soft", ic: "text-coral-deep" },
];

const freeTier = ["5 PDFs / month", "2 tutor sessions (10 messages each)", "Spaced repetition", "Progress stats"];
const premiumTier = ["50 PDFs / month", "50 messages per tutor session", "Advanced analytics", "Priority support"];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-ink overflow-x-hidden">
      
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-2xl">
        <div className="flex items-center justify-between h-14 pl-4 pr-2.5 rounded-full border border-line bg-white/80 backdrop-blur-md shadow-soft">
          <Logo />
          <div className="flex items-center gap-1.5">
            <Link href="/sign-in"><Button variant="ghost" size="sm">Sign in</Button></Link>
            <Link href="/sign-up"><Button variant="dark" size="sm">Get started</Button></Link>
          </div>
        </div>
      </nav>

      {/* 1. Hero */}
      <section className="relative px-6 pt-44 pb-32 md:pt-52 md:pb-44 text-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="float-a absolute -top-32 left-[12%] w-[520px] h-[520px] rounded-[58%_42%_55%_45%/50%_55%_45%_50%] bg-coral opacity-40 blur-3xl" />
          <div className="float-b absolute top-24 right-[-6%] w-[420px] h-[420px] rounded-[45%_55%_40%_60%/55%_45%_55%_45%] bg-lavender blur-3xl" />
          <div className="float-a absolute bottom-[-6rem] left-[-6%] w-[380px] h-[380px] rounded-[52%_48%_60%_40%/45%_55%_45%_55%] bg-sage blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative max-w-3xl mx-auto"
        >
          <h1 className="font-medium text-[46px] leading-[1.04] sm:text-6xl md:text-[84px] tracking-[-0.035em] text-ink mb-7">
            Turn your {" "}
            <span className="font-hand text-[1.25em] leading-none text-ink-mute inline-block -rotate-3 px-1">notes</span>{" "}
            into exam confidence
          </h1>
          <p className="text-lg md:text-xl text-ink-soft leading-relaxed mb-10 max-w-lg mx-auto">
            Upload a PDF and get flashcards, a spaced-repetition schedule and an AI tutor for whatever you&apos;re stuck on.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link href="/sign-up">
              <Button size="lg" className="gap-2">
                Start for free <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button variant="outline" size="lg">Sign in</Button>
            </Link>
          </div>
          <p className="text-xs text-ink-mute mt-5">Free tier includes 5 PDFs a month. No card needed.</p>
        </motion.div>
      </section>

      {/* 2. Demo — lavender panel */}
      <section className="px-3 md:px-6">
        <div className="relative overflow-hidden rounded-[40px] bg-lavender px-6 md:px-14 py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="float-b absolute -top-24 -right-16 w-[360px] h-[360px] rounded-[50%_50%_45%_55%/55%_45%_55%_45%] bg-coral opacity-30 blur-3xl" />
            <div className="float-a absolute -bottom-24 -left-10 w-[320px] h-[320px] rounded-[45%_55%_50%_50%/50%_50%_55%_45%] bg-sage blur-3xl" />
          </div>
          <div className="relative max-w-5xl mx-auto">
            <motion.div {...reveal()} className="mb-12">
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] text-ink">See it in action</h2>
              <p className="text-xl md:text-3xl font-medium tracking-tight text-ink-mute mt-1">Click each tab to explore the features.</p>
            </motion.div>
            <motion.div {...reveal(0.08)}>
              <ProductDemo />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="px-6 md:px-14 py-28">
        <div className="max-w-5xl mx-auto">
          <motion.div {...reveal()} className="mb-16">
            <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] text-ink">From PDF to exam-ready</h2>
            <p className="text-xl md:text-3xl font-medium tracking-tight text-ink-mute mt-1">Four steps. No setup.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map(({ icon: Icon, step, title, desc, chip, ic }, i) => (
              <motion.div
                key={step}
                {...reveal(i * 0.06)}
                className={`rounded-[28px] border border-line bg-white p-6 shadow-soft ${i % 2 === 1 ? "md:translate-y-8" : ""}`}
              >
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-11 h-11 rounded-2xl ${chip} grid place-items-center`}>
                    <Icon className={`w-[18px] h-[18px] ${ic}`} />
                  </div>
                  <span className="font-hand text-3xl leading-none text-ink-mute">{step}</span>
                </div>
                <h3 className="text-lg font-medium text-ink mb-1.5">{title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pricing — lavender panel */}
      <section className="px-3 md:px-6">
        <div className="relative overflow-hidden rounded-[40px] bg-lavender px-6 md:px-14 py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="float-a absolute -top-20 left-[8%] w-[340px] h-[340px] rounded-[55%_45%_50%_50%/45%_55%_45%_55%] bg-coral opacity-30 blur-3xl" />
            <div className="float-b absolute -bottom-24 right-[4%] w-[360px] h-[360px] rounded-[48%_52%_58%_42%/52%_48%_52%_48%] bg-sage blur-3xl" />
          </div>
          <div className="relative max-w-3xl mx-auto">
            <motion.div {...reveal()} className="mb-12">
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.025em] text-ink">Simple pricing</h2>
              <p className="text-xl md:text-3xl font-medium tracking-tight text-ink-mute mt-1">Free while in preview. Paid plans are coming soon.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div {...reveal()} className="rounded-[32px] border border-line bg-white p-8 shadow-soft">
                <p className="text-sm text-ink-mute mb-1">Free</p>
                <p className="text-5xl font-medium tracking-tight text-ink mb-7">
                  £0 <span className="text-base font-normal text-ink-mute tracking-normal">/ month</span>
                </p>
                <ul className="space-y-3.5 mb-8">
                  {freeTier.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <CheckCircle className="w-4 h-4 text-sage-deep shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up" className="block">
                  <Button variant="dark" className="w-full">Get started</Button>
                </Link>
              </motion.div>

              <motion.div {...reveal(0.08)} className="rounded-[32px] border border-[#ddd0f7] bg-coral-soft p-8">
                <p className="text-sm text-ink-soft mb-1">Premium</p>
                <p className="text-5xl font-medium tracking-tight text-ink mb-7">
                  £9 <span className="text-base font-normal text-ink-soft tracking-normal">/ month</span>
                </p>
                <ul className="space-y-3.5 mb-8">
                  {premiumTier.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <CheckCircle className="w-4 h-4 text-coral-deep shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant="secondary" className="w-full bg-white text-ink-mute disabled:opacity-100" disabled>Coming soon</Button>
              </motion.div>
            </div>
            <motion.p {...reveal(0.12)} className="text-xs text-ink-mute mt-8 text-center">
              This is a showcase project, so no payments are taken.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-14 py-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <Logo />
          <p className="text-xs text-ink-mute">© 2026 Cards to Study. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-ink-mute hover:text-ink transition-colors duration-150">Privacy</Link>
            <Link href="/terms" className="text-sm text-ink-mute hover:text-ink transition-colors duration-150">Terms</Link>
            
          </div>
        </div>
      </footer>
    </div>
  );
}