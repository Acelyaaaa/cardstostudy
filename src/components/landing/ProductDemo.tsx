"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, RotateCcw, MessageSquare } from "lucide-react";
import dynamic from "next/dynamic";

const UploadDemo = dynamic(() => import("./UploadDemo"), { ssr: false });
const SpacedRepDemo = dynamic(() => import("./SpacedRepDemo"), { ssr: false });
const TutorDemo = dynamic(() => import("./TutorDemo"), { ssr: false });

const tabs = [
  { id: "upload", icon: FileText, label: "Upload & generate", sublabel: "PDF to flashcards", chip: "bg-coral-soft", ic: "text-coral-deep" },
  { id: "study", icon: RotateCcw, label: "Spaced repetition", sublabel: "Study at the right time", chip: "bg-sage", ic: "text-sage-deep" },
  { id: "tutor", icon: MessageSquare, label: "AI tutor", sublabel: "Ask anything", chip: "bg-[#e4e0f0]", ic: "text-lavender-deep" },
];

const demos = [UploadDemo, SpacedRepDemo, TutorDemo];

export default function ProductDemo() {
  const [active, setActive] = useState(0);
  const Demo = demos[active];

  return (
    <div className="grid grid-cols-1 md:grid-cols-[230px_1fr] gap-4 items-start">
      <div className="flex md:flex-col gap-2">
        {tabs.map((tab, i) => {
          const Icon = tab.icon;
          const isActive = active === i;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-3 p-3.5 rounded-3xl text-left w-full transition-[background-color,box-shadow,transform] duration-150 ease-out active:scale-[0.98] ${
                isActive ? "bg-white shadow-soft" : "bg-white/40 hover:bg-white/70"
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl ${tab.chip} grid place-items-center shrink-0`}>
                <Icon className={`w-4 h-4 ${tab.ic}`} />
              </div>
              <div className="min-w-0 hidden md:block">
                <p className={`text-sm font-medium leading-tight ${isActive ? "text-ink" : "text-ink-soft"}`}>{tab.label}</p>
                <p className="text-xs text-ink-mute mt-0.5">{tab.sublabel}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-[28px] border border-line bg-cream overflow-hidden shadow-soft">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-white">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-coral" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#f3e3c3]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#cfe0d1]" />
          </div>
          <div className="flex-1 bg-cream border border-line rounded-full h-6 mx-5 flex items-center px-3">
            <span className="text-[11px] text-ink-mute">cardstostudy.app/dashboard/{tabs[active].id}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="h-[300px]"
          >
            <Demo />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}