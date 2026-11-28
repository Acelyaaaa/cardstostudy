"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, Flame, Target, Trophy, Loader2, FileUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.23, 1, 0.32, 1] as const;

type Stats = {
  total_cards_studied: number;
  total_sessions: number;
  current_streak: number;
  longest_streak: number;
  overall_accuracy: string | number;
} | null;

type DeckRow = {
  id: number;
  name: string;
  total_cards: number;
  cards_studied: number;
  accuracy: string | number;
};

export default function ProgressPage() {
  const [stats, setStats] = useState<Stats>(null);
  const [decks, setDecks] = useState<DeckRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => {
        setStats(d.stats);
        setDecks(d.decks ?? []);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-5 h-5 text-ink-mute animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="max-w-3xl mx-auto text-center py-16 text-ink-soft">We couldn&apos;t load your progress.</div>;
  }

  const cards = [
    { label: "Cards reviewed", value: stats?.total_cards_studied ?? 0, icon: Brain, color: "text-lavender-deep", bg: "bg-lavender" },
    { label: "Accuracy", value: `${Math.round(Number(stats?.overall_accuracy ?? 0))}%`, icon: Target, color: "text-sage-deep", bg: "bg-sage" },
    { label: "Current streak", value: stats?.current_streak ?? 0, icon: Flame, color: "text-coral-deep", bg: "bg-coral-soft" },
    { label: "Best streak", value: stats?.longest_streak ?? 0, icon: Trophy, color: "text-[#8a5a1f]", bg: "bg-[#fff1dc]" },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-medium tracking-[-0.02em] text-ink">Progress</h1>
        <p className="text-sm text-ink-soft mt-1">
          You&apos;ve studied on {stats?.total_sessions ?? 0} day{stats?.total_sessions === 1 ? "" : "s"} so far.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {cards.map(({ label, value, icon: Icon, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.25, ease: EASE }}
            className="rounded-3xl border border-line bg-white p-5 shadow-soft"
          >
            <div className={`w-9 h-9 rounded-2xl ${bg} flex items-center justify-center mb-4`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div className="text-3xl font-medium tracking-tight text-ink">{value}</div>
            <div className="text-xs text-ink-mute mt-0.5">{label}</div>
          </motion.div>
        ))}
      </div>

      <h2 className="text-xs font-medium text-ink-mute uppercase tracking-wide mb-3">By deck</h2>

      {decks.length === 0 ? (
        <div className="border-2 border-dashed border-[#e3ded4] bg-white rounded-[32px] p-12 text-center">
          <p className="text-sm text-ink-soft mb-5">No decks yet. Upload a PDF to start tracking progress.</p>
          <Link href="/dashboard/upload">
            <Button className="gap-2"><FileUp className="w-4 h-4" /> Upload a PDF</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {decks.map((d) => {
            const pct = d.total_cards ? Math.round((d.cards_studied / d.total_cards) * 100) : 0;
            return (
              <Link key={d.id} href={`/dashboard/decks/${d.id}`}>
                <div className="rounded-3xl border border-line bg-white p-5 shadow-soft hover:border-coral transition-colors duration-150">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <p className="font-medium text-ink truncate">{d.name}</p>
                    <p className="text-xs text-ink-mute shrink-0">
                      {d.cards_studied}/{d.total_cards} studied · {Math.round(Number(d.accuracy))}% accuracy
                    </p>
                  </div>
                  <div className="h-1.5 w-full bg-[#f1ede5] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-coral rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}