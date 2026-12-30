"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { ScrapbookCard } from "./ScrapbookCard";
import { HeartDoodle, PixelBunny } from "./Doodles";

const LETTER_LINES = [
  "So... there's something I've been wanting to tell you.",
  "Honestly, I don't really know how to say this without feeling embarrassed.",
  "But there's something about you that makes my days a little better.",
  "I think I might have a little crush on you.",
];

export function ConfessionPage({
  curious,
  onBack,
  onSubmit,
}: {
  curious: boolean;
  onBack: () => void;
  onSubmit: (response: string) => void;
}) {
  const [response, setResponse] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSend = response.trim().length > 0;

  const handleSend = () => {
    if (!canSend) {
      textareaRef.current?.focus();
      return;
    }
    onSubmit(response);
  };

  return (
    <ScrapbookCard tilt={0.6} tape="corner" className="max-w-[580px]">
      <button
        type="button"
        onClick={onBack}
        className="font-note -ml-1 inline-flex min-h-[36px] items-center gap-1 rounded-full px-2 text-sm text-ink-soft transition-colors hover:text-rose-deep"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        back
      </button>

      <div className="pointer-events-none absolute -right-2 top-4 opacity-90" aria-hidden="true">
        <motion.div
          animate={{ rotate: [-4, 3, -4], y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <PixelBunny size={92} className="h-auto w-[72px] sm:w-[92px]" />
        </motion.div>
      </div>

      {curious && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-hand text-2xl text-rose-deep"
        >
          iya iya, aku cerita sekarang, janji~
        </motion.p>
      )}

      <h2 className="font-hand mt-1 text-4xl font-bold text-ink sm:text-5xl">
        dear you,
      </h2>

      <div className="letter-lines mt-5 space-y-4 pr-2 sm:pr-10">
        {LETTER_LINES.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 + i * 0.22, duration: 0.5 }}
            className={`${i === LETTER_LINES.length - 1 ? "font-hand text-3xl font-semibold text-rose-deep sm:text-4xl" : "font-note text-lg leading-[36px] text-ink sm:text-xl"}`}
          >
            {line}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.45 }}
        className="mt-7"
      >
        <label htmlFor="response" className="font-note mb-2 block text-base text-ink">
          now, what would you say? 🥺
        </label>
        <div className="relative">
          <textarea
            id="response"
            ref={textareaRef}
            value={response}
            onChange={(e) => setResponse(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            rows={3}
            maxLength={600}
            placeholder="Type your honest response here..."
            className="w-full resize-none rounded-2xl border-[1.5px] border-rose/35 bg-white/85 px-4 py-3 pr-11 font-body text-[15px] leading-relaxed text-ink shadow-[0_2px_8px_rgba(180,100,135,0.08)] transition-colors placeholder:font-note placeholder:text-base focus:border-rose/70"
          />
          <HeartDoodle
            className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 opacity-60"
            color="#f6b4cc"
          />
        </div>

        <div className="mt-3 flex flex-col items-center justify-between gap-2 sm:flex-row">
          <span className="font-note text-xs text-ink-soft/80">
            press Enter to send · Shift+Enter for a new line
          </span>
          <motion.button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            whileHover={canSend ? { scale: 1.04 } : undefined}
            whileTap={canSend ? { scale: 0.96 } : undefined}
            className="btn-cute font-note inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-lg disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Send my response ♡
            <Send className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </motion.div>
    </ScrapbookCard>
  );
}
