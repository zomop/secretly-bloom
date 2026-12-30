"use client";

import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import type { EndingKind } from "@/lib/response";
import { ScrapbookCard } from "./ScrapbookCard";
import { CelebrationParticles, FlowerDoodle, HeartDoodle, PixelBunny, StarDoodle } from "./Doodles";

type Props = {
  kind: Exclude<EndingKind, "horror">;
  onRestart: () => void;
  onRetry: () => void;
};

export function NormalEnding({ kind, onRestart, onRetry }: Props) {
  if (kind === "love") {
    return (
      <div className="relative w-full">
        <CelebrationParticles />
        <ScrapbookCard tilt={1} tape="top" className="relative z-10">
          <motion.div
            className="flex justify-center"
            initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.15 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <PixelBunny size={180} priority className="h-auto w-[150px] sm:w-[180px]" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-3 text-center"
          >
            <div className="flex items-center justify-center gap-2 text-rose">
              <HeartDoodle className="h-6 w-6" />
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <HeartDoodle className="h-6 w-6 rotate-12" />
            </div>
            <h2 className="font-hand mt-2 text-5xl font-bold text-rose-deep sm:text-6xl">
              Aaaa!! it&apos;s mutual!! ♡
            </h2>
            <p className="font-note mt-3 text-xl leading-relaxed text-ink">
              Kamu bikin aku senyum terus sekarang, serius deh 🥹
            </p>
            <p className="font-note mt-2 text-lg leading-relaxed text-ink-soft">
              I&apos;m so glad I finally told you. Maybe this is the start of something really sweet...
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-7 flex justify-center"
          >
            <motion.button
              type="button"
              onClick={onRestart}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="btn-cute font-note inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-lg"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Baca lagi dari awal
            </motion.button>
          </motion.div>
        </ScrapbookCard>
      </div>
    );
  }

  if (kind === "confused") {
    return (
      <ScrapbookCard tilt={-1.2} tape="corner">
        <div className="relative flex justify-center">
          <motion.div
            animate={{ rotate: [-9, 9, -6, 6, -9], y: [0, -5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <PixelBunny size={170} priority className="h-auto w-[145px] sm:w-[170px]" />
          </motion.div>
          {[
            { left: "12%", top: "4%", delay: 0 },
            { left: "78%", top: "10%", delay: 0.5 },
            { left: "68%", top: "-4%", delay: 1 },
          ].map((q, i) => (
            <motion.span
              key={i}
              className="font-hand absolute text-4xl font-bold text-rose"
              style={{ left: q.left, top: q.top }}
              animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.2, delay: q.delay, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              ?
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-4 text-center"
        >
          <h2 className="font-hand text-5xl font-bold text-ink sm:text-6xl">
            Eh... bingung ya?
          </h2>
          <p className="font-note mt-3 text-xl leading-relaxed text-ink">
            Wajar kok, aku juga deg-degan banget nulis suratnya tadi 😳
          </p>
          <p className="font-note mt-2 text-lg text-ink-soft">
            Nggak usah buru-buru, mau coba jawab lagi pelan-pelan?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={onRetry}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-cute font-note inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-lg sm:w-auto"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Coba jawab lagi
          </motion.button>
          <motion.button
            type="button"
            onClick={onRestart}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="btn-cute-ghost font-note inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-base sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Kembali ke awal
          </motion.button>
        </motion.div>
      </ScrapbookCard>
    );
  }

  return (
    <ScrapbookCard tilt={0.5} tape="top">
      <div className="flex justify-center gap-3" aria-hidden="true">
        <FlowerDoodle className="h-9 w-9 -rotate-12 opacity-80" color="#f6c1d4" />
        <StarDoodle className="h-7 w-7 self-end opacity-70" color="#f9d6e3" />
        <HeartDoodle className="h-8 w-8 rotate-12 opacity-80" color="#f5b6cb" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-4 text-center"
      >
        <h2 className="font-hand text-5xl font-bold text-ink sm:text-6xl">
          Makasih ya sudah jujur ♡
        </h2>
        <p className="font-note mt-3 text-xl leading-relaxed text-ink">
          Nggak apa-apa kok, aku tetap senang bisa berani cerita ke kamu.
        </p>
        <p className="font-note mt-2 text-lg leading-relaxed text-ink-soft">
          No pressure at all — thank you for being kind about it. 🌷
        </p>
      </motion.div>

      <motion.div
        className="mt-5 flex justify-center"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <PixelBunny size={126} className="h-auto w-[108px] opacity-90 sm:w-[126px]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="mt-4 flex justify-center"
      >
        <motion.button
          type="button"
          onClick={onRestart}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-cute-ghost font-note inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-lg"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Kembali ke awal
        </motion.button>
      </motion.div>

      <Heart className="mx-auto mt-5 h-4 w-4 text-rose/60" aria-hidden="true" />
    </ScrapbookCard>
  );
}
