"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { buildNotesPdf, exportFileName, savePdf, type ExportCard } from "@/lib/export";

export default function ExportButtons({
  deckName,
  cards,
}: {
  deckName: string;
  cards: ExportCard[];
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [bytes, setBytes] = useState<Uint8Array | null>(null);
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setBytes(null);
    setError(false);
    buildNotesPdf(deckName, cards)
      .then((b) => !cancelled && setBytes(b))
      .catch((e) => {
        console.error("PDF build failed:", e);
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [open, deckName, cards]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !saving && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, saving]);

  const save = async () => {
    if (!bytes || saving) return; 
    setSaving(true);
    try {
      const result = await savePdf(bytes, exportFileName(deckName));
      if (result === "saved") {
        toast("Notes saved as PDF");
        setOpen(false);
      }
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't save the file", "error");
    } finally {
      setSaving(false);
    }
  };

  if (cards.length === 0) return null;

  return (
    <>
      <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setOpen(true)}>
        <FileDown className="w-3.5 h-3.5" /> Export notes
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2b2926]/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => !saving && setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Notes preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] border border-line w-full max-w-2xl max-h-[90vh] flex flex-col shadow-soft"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-line">
                <div>
                  <h3 className="text-lg font-medium text-ink">Notes preview</h3>
                  <p className="text-xs text-ink-mute mt-0.5">All your questions and answers on one page.</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  disabled={saving}
                  aria-label="Close"
                  className="text-ink-mute hover:text-ink transition-colors duration-150"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-cream p-4 sm:p-6">
                <article className="mx-auto max-w-xl bg-white border border-line shadow-soft rounded-2xl p-6 sm:p-8">
                  <h4 className="text-xl font-medium text-ink mb-1">{deckName}</h4>
                  <p className="text-xs text-ink-mute pb-4 mb-5 border-b border-line">
                    {cards.length} flashcard{cards.length === 1 ? "" : "s"}
                  </p>
                  <div className="space-y-5">
                    {cards.map((c, i) => (
                      <div key={i} className="border-l-[3px] border-coral pl-3.5">
                        <p className="text-sm font-medium text-ink mb-1.5">
                          {i + 1}. {c.front}
                        </p>
                        <p className="text-sm text-ink-soft leading-relaxed">{c.back}</p>
                        {c.difficulty && (
                          <p className="text-[10px] uppercase tracking-wide text-ink-mute mt-2">{c.difficulty}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-line">
                <p className="text-xs text-coral-deep">{error ? "We couldn't prepare the PDF. Please try again." : ""}</p>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>Close</Button>
                  <Button onClick={save} disabled={!bytes || saving} className="gap-2">
                    {bytes && !saving ? (
                      <FileDown className="w-4 h-4" />
                    ) : (
                      !error && <Loader2 className="w-4 h-4 animate-spin" />
                    )}
                    Save as PDF
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}