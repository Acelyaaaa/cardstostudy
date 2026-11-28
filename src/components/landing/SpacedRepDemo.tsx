"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cards = [
  { q: "What does ATP stand for?", a: "Adenosine Triphosphate: the primary energy currency of the cell." },
  { q: "Define cellular respiration", a: "Converting glucose and oxygen into ATP, CO₂, and water." },
  { q: "What is the role of ribosomes?", a: "Synthesising proteins by translating mRNA sequences." },
];

const responses = [
  { key: "again", label: "Again", cls: "bg-coral-soft text-coral-deep hover:bg-[#e4d9f8]" },
  { key: "hard", label: "Hard", cls: "bg-[#fff1dc] text-[#8a5a1f] hover:bg-[#ffe9c9]" },
  { key: "good", label: "Good", cls: "bg-sage text-sage-deep hover:bg-[#dce7dc]" },
  { key: "easy", label: "Easy", cls: "bg-lavender text-lavender-deep hover:bg-[#e5e2ee]" },
];

export default function SpacedRepDemo() {
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const card = cards[cardIndex % cards.length];

  const handleAnswer = () => {
    setTimeout(() => {
      setCardIndex((i) => i + 1);
      setFlipped(false);
    }, 250);
  };

  return (
    <div className="p-6 flex flex-col gap-3 h-full justify-center">
      <div className="flex items-center justify-between text-xs text-ink-mute mb-1">
        <span>Card {(cardIndex % cards.length) + 1} of {cards.length}</span>
        <span className="text-sage-deep font-medium">8 day streak</span>
      </div>

      <div
        className="relative cursor-pointer select-none"
        style={{ perspective: 1000 }}
        onClick={() => setFlipped((f) => !f)}
      >
        <motion.div
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
          className="relative"
        >
          <div
            className="rounded-3xl border border-line bg-white p-6 min-h-[120px] flex flex-col justify-between shadow-soft"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-xs text-ink-mute uppercase tracking-wide">Question</p>
            <p className="text-sm font-medium text-ink mt-2">{card.q}</p>
            <p className="text-xs text-ink-mute mt-3">tap to reveal</p>
          </div>
          <div
            className="absolute inset-0 rounded-3xl border border-[#ddd0f7] bg-coral-soft p-6 flex flex-col justify-center"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <p className="text-xs text-coral-deep uppercase tracking-wide mb-2">Answer</p>
            <p className="text-sm text-ink leading-relaxed">{card.a}</p>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {flipped && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-4 gap-2"
          >
            {responses.map(({ key, label, cls }) => (
              <button
                key={key}
                onClick={handleAnswer}
                className={`text-xs font-medium py-2.5 rounded-full transition-[background-color,transform] duration-150 active:scale-[0.97] ${cls}`}
              >
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}