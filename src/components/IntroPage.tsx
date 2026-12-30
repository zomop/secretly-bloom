"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { ScrapbookCard } from "./ScrapbookCard";
import { HeartDoodle, PixelBunny, SparkleDoodle } from "./Doodles";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.14 + i * 0.11, duration: 0.45, ease: "easeOut" as const },
  }),
};

export function IntroPage({
  onBegin,
}: {
  onBegin: (choice: "yes" | "what") => void;
}) {
  return (
    <ScrapbookCard tilt={-1} tape="top">
      <div className="pointer-events-none absolute left-5 top-5 opacity-70" aria-hidden="true">
        <SparkleDoodle className="h-7 w-7" />
      </div>
      <div className="pointer-events-none absolute bottom-5 right-6 opacity-75" aria-hidden="true">
        <HeartDoodle className="h-7 w-7 -rotate-12" />
      </div>

      <motion.p
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-note text-center text-sm tracking-wide text-rose/80"
      >
        a little note, just for you ♡
      </motion.p>

      <motion.h1
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-hand mt-2 text-center text-5xl font-bold leading-tight text-ink sm:text-6xl"
      >
        Ehh halloo...
      </motion.h1>

      <motion.div
        className="my-3 flex justify-center"
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.35, type: "spring", stiffness: 180, damping: 16 }}
      >
        <motion.div
          animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <PixelBunny size={178} priority className="h-auto w-[150px] select-none sm:w-[178px]" />
        </motion.div>
      </motion.div>

      <motion.p
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-note mx-auto max-w-[380px] text-center text-lg leading-relaxed text-ink sm:text-xl"
      >
        Aku sebenarnya mau bilang sesuatu ke kamu, tapi aku maluuu.
      </motion.p>

      <motion.p
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-hand mt-3 text-center text-3xl text-rose-deep sm:text-4xl"
      >
        Can I tell you something? :(
      </motion.p>

      <motion.div
        custom={4}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <motion.button
          type="button"
          onClick={() => onBegin("yes")}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-cute font-note inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 text-lg sm:w-auto"
        >
          Yess, tell me!
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onBegin("what")}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-cute-ghost font-note inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 text-lg sm:w-auto"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Apaa emangnya?
        </motion.button>
      </motion.div>

      <motion.p
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="font-note mt-6 text-center text-xs text-ink-soft/80"
      >
        (click either one, i&apos;m too shy to choose hehe)
      </motion.p>
    </ScrapbookCard>
  );
}
