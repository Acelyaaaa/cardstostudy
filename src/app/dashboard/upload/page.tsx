"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FileUp, CheckCircle, RefreshCw, X, Loader2, Brain, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import ExportButtons from "@/components/ExportButtons";

type Stage = "idle" | "processing" | "done" | "error";

interface Card {
  front: string;
  back: string;
  difficulty: string;
}


const MAX_BYTES = 3_000_000;

function FlipCard({ card }: { card: Card }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="cursor-pointer h-48" style={{ perspective: 1000 }} onClick={() => setFlipped((f) => !f)}>
      <div
        className="relative w-full h-full transition-transform duration-[400ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <div
          className="absolute inset-0 rounded-3xl border border-line bg-white p-5 flex flex-col justify-between overflow-hidden shadow-soft"
          style={{ backfaceVisibility: "hidden" }}
        >
          <Badge variant={card.difficulty as "easy" | "medium" | "hard"} className="self-start">{card.difficulty}</Badge>
          <p className="text-sm font-medium text-ink leading-snug">{card.front}</p>
          <p className="text-xs text-ink-mute">Click to flip</p>
        </div>
        <div
          className="absolute inset-0 rounded-3xl border border-[#ddd0f7] bg-coral-soft p-5 flex items-center overflow-y-auto"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <p className="text-xs text-ink leading-relaxed">{card.back}</p>
        </div>
      </div>
    </div>
  );
}

export default function UploadPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [stage, setStage] = useState<Stage>("idle");
  const [cards, setCards] = useState<Card[]>([]);
  const [deckId, setDeckId] = useState<number | null>(null);
  const [deckName, setDeckName] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const [usage, setUsage] = useState<{ used: number; limit: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const limitReached = usage ? usage.used >= usage.limit : false;

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => d.usage && setUsage(d.usage))
      .catch(() => {});
  }, []);

  const handleFile = useCallback(
    async (file: File) => {
      if (limitReached) {
        toast("You've used all your free PDFs this month", "error");
        return;
      }
      if (!file.name.toLowerCase().endsWith(".pdf")) {
        toast("Please upload a PDF file", "error");
        return;
      }
      if (file.size > MAX_BYTES) {
        toast("PDF must be under 3MB. Try compressing it or splitting it into chapters.", "error");
        return;
      }

      setFileName(file.name);
      setStage("processing");

      const reader = new FileReader();
      reader.onerror = () => {
        setErrorMsg("Couldn't read that file. Please try again.");
        setStage("error");
      };
      reader.onload = async () => {
        try {
          const base64 = (reader.result as string).split(",")[1];

          const r = await fetch("/api/generate-flashcards", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ pdfBase64: base64, fileName: file.name }),
          });

          const data = await r.json().catch(() => ({}));
          if (r.status === 413) {
            throw new Error("PDF must be under 3MB. Try compressing it or splitting it into chapters.");
          }
          if (!r.ok) throw new Error(data.error || "Generation failed");

          setCards(data.flashcards);
          setDeckId(data.deckId);
          setDeckName(data.deckName);
          if (data.usage) setUsage(data.usage);
          setStage("done");
          toast(`${data.count} flashcards generated`);
        } catch (e) {
          setErrorMsg(e instanceof Error ? e.message : "Something went wrong");
          setStage("error");
        }
      };
      reader.readAsDataURL(file);
    },
    [limitReached, toast]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const reset = () => {
    setStage("idle");
    setCards([]);
    setDeckId(null);
    setFileName("");
    setErrorMsg("");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
        className="mb-8"
      >
        <h1 className="text-3xl font-medium tracking-[-0.02em] text-ink mb-1">Upload notes</h1>
        <p className="text-sm text-ink-soft">Drop in a PDF and get 5 flashcards covering its key ideas.</p>
        {usage && (
          <p className="text-xs text-ink-mute mt-1">
            {Math.max(usage.limit - usage.used, 0)} of {usage.limit} free PDFs left this month
          </p>
        )}
      </motion.div>

      <AnimatePresence mode="wait">
        {stage === "idle" && (
          <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            {limitReached && (
              <div className="mb-4 rounded-2xl border border-[#f3e3c3] bg-[#fff8ea] p-4 text-sm text-[#8a5a1f]">
                You&apos;ve used all {usage?.limit} free PDFs this month. They reset on the 1st.
              </div>
            )}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current?.click()}
              className={`border-2 border-dashed rounded-[32px] p-14 text-center cursor-pointer transition-colors duration-150 ${
                limitReached ? "opacity-50 pointer-events-none " : ""
              }${dragOver ? "border-coral bg-coral-soft" : "border-[#e3ded4] bg-white hover:border-coral hover:bg-[#faf8ff]"}`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                  e.target.value = ""; // lets the same file be picked again
                }}
              />
              <div className="w-14 h-14 rounded-3xl bg-coral-soft flex items-center justify-center mx-auto mb-5">
                <FileUp className="w-6 h-6 text-coral-deep" />
              </div>
              <p className="font-medium text-ink mb-1">Drag your PDF here</p>
              <p className="text-sm text-ink-mute">or click to browse · up to 3MB</p>
            </div>
          </motion.div>
        )}

        {stage === "processing" && (
          <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="text-center py-16">
            <div className="w-14 h-14 rounded-3xl bg-coral-soft flex items-center justify-center mx-auto mb-5">
              <Loader2 className="w-6 h-6 text-coral-deep animate-spin" />
            </div>
            <p className="font-medium text-ink mb-1">Reading your notes…</p>
            <p className="text-sm text-ink-mute">This usually takes 10–30 seconds</p>
          </motion.div>
        )}

        {stage === "error" && (
          <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="text-center py-16">
            <p className="font-medium text-ink mb-1">Hmm, something went wrong</p>
            <p className="text-sm text-coral-deep mb-6">{errorMsg}</p>
            <Button onClick={reset} variant="outline">Try again</Button>
          </motion.div>
        )}

        {stage === "done" && (
          <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-sage flex items-center justify-center shrink-0">
                <CheckCircle className="w-4 h-4 text-sage-deep" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-ink truncate">{deckName}</p>
                <p className="text-xs text-ink-mute truncate">
                  {cards.length} flashcards from {fileName} · saved to My decks
                </p>
              </div>
              <button onClick={reset} aria-label="Start over" className="text-ink-mute hover:text-ink transition-colors duration-150">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mb-5">
              <ExportButtons deckName={deckName} cards={cards} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {cards.map((card, i) => (
                <FlipCard key={i} card={card} />
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => router.push(`/dashboard/study?deckId=${deckId}`)} className="flex-1 gap-2">
                <Brain className="w-4 h-4" /> Study now
              </Button>
              <Button onClick={() => router.push(`/dashboard/decks/${deckId}`)} variant="outline" className="gap-2">
                <BookOpen className="w-4 h-4" /> View deck
              </Button>
              <Button onClick={reset} variant="ghost" className="gap-2">
                <RefreshCw className="w-4 h-4" /> New
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}