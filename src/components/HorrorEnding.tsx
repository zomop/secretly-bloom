"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Undo2 } from "lucide-react";
import { assetPath } from "@/lib/paths";

/** The hidden ending. The Momo photograph is used exclusively in this component. */
export function HorrorEnding({ onGoBack }: { onGoBack: () => void }) {
  return (
    <motion.div
      role="alert"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
      className="horror-scene fixed inset-0 z-50 flex min-h-svh flex-col items-center justify-center overflow-y-auto px-4 py-10"
    >
      <div className="horror-grain absolute inset-0" aria-hidden="true" />
      <div className="horror-scanlines absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, transparent 22%, rgba(0,0,0,0.82) 88%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-[560px] flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="glitch-title text-lg text-[#d85b6b] sm:text-xl"
        >
          OH...
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.25, duration: 0.9 }}
          className="glitch-title mt-2 text-2xl font-bold text-[#f3e9ea] sm:text-4xl"
        >
          YOU REALLY DID THAT?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 1.95, duration: 1.2, ease: "easeOut" }}
          className="relative mt-7 overflow-hidden rounded-[10px] bg-black"
        >
          <Image
            src={assetPath("/images/momo.jpg")}
            alt="Momo: a unsettling figure wrapped in a white blanket with wide, staring eyes"
            width={640}
            height={853}
            priority
            className="horror-photo block h-auto max-h-[54svh] w-auto max-w-[82vw] object-contain sm:max-h-[58svh]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 45%, rgba(10,0,3,0.55) 100%)",
            }}
            aria-hidden="true"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.1, duration: 1.1 }}
          className="font-glitch mt-7 text-sm tracking-widest text-[#e6d7da] sm:text-base"
        >
          Should&apos;ve been nicer.{" "}
          <span className="text-[#c8283e]">♡</span>
        </motion.p>

        <motion.button
          type="button"
          onClick={onGoBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ delay: 3.8, duration: 0.6 }}
          className="mt-9 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2 font-mono text-xs tracking-wider text-white/80 transition-colors hover:border-[#c8283e]/70 hover:bg-white/10 hover:text-white"
        >
          <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          Go back
        </motion.button>
      </div>
    </motion.div>
  );
}
