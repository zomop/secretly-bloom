"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Undo2, Volume2, VolumeX } from "lucide-react";
import { assetPath } from "@/lib/paths";

/** The hidden ending: instant full-screen Momo jumpscare with eerie sound. */
export function HorrorEnding({
  onGoBack,
  soundMuted,
  onToggleSound,
}: {
  onGoBack: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
}) {
  return (
    <motion.div
      role="alert"
      aria-live="assertive"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.08 }}
      className="horror-scene fixed inset-0 z-50 h-[100dvh] w-screen overflow-hidden"
    >
      {/* Full-viewport Momo photo, instantly in your face */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.09, x: -12 }}
        animate={{ scale: [1.09, 1.0, 1.015], x: [-12, 8, 0] }}
        transition={{ duration: 0.18, times: [0, 0.5, 1], ease: "easeOut" }}
      >
        <Image
          src={assetPath("/images/momo.jpg")}
          alt="Momo: a unsettling figure wrapped in a white blanket with wide, staring eyes"
          fill
          priority
          sizes="100vw"
          className="horror-photo object-cover"
          style={{ objectPosition: "50% 30%" }}
        />
      </motion.div>

      <div className="horror-grain absolute inset-0" aria-hidden="true" />
      <div className="horror-scanlines absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 32%, transparent 18%, rgba(6,0,2,0.72) 95%), linear-gradient(to bottom, rgba(6,0,2,0.45) 0%, transparent 22%, transparent 48%, rgba(6,0,2,0.85) 78%, rgba(6,0,2,0.97) 100%)",
        }}
        aria-hidden="true"
      />

      <motion.button
        type="button"
        onClick={onToggleSound}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.2 }}
        aria-label={soundMuted ? "Unmute sound" : "Mute sound"}
        className="absolute right-4 top-4 z-20 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3.5 py-2 font-mono text-[11px] tracking-wider text-white/75 backdrop-blur-sm transition-colors hover:border-[#c8283e]/70 hover:text-white"
      >
        {soundMuted ? (
          <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {soundMuted ? "SOUND OFF" : "SOUND ON"}
      </motion.button>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] text-center">
        <motion.p
          initial={{ opacity: 0, x: -6, skewX: -12 }}
          animate={{ opacity: 1, x: 0, skewX: 0 }}
          transition={{ delay: 0.08, duration: 0.09 }}
          className="glitch-title glitch-snap text-lg text-[#e0485b] sm:text-2xl"
        >
          OH...
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 1.12, filter: "blur(2px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.28, duration: 0.12 }}
          className="glitch-title glitch-snap mt-1.5 text-[clamp(1.15rem,5.5vw,3rem)] font-bold text-[#f3e9ea]"
        >
          YOU REALLY DID THAT?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.35 }}
          className="font-glitch mt-3 text-xs tracking-widest text-[#e6d7da] sm:text-sm"
        >
          Should&apos;ve been nicer. <span className="text-[#c8283e]">♡</span>
        </motion.p>

        <motion.button
          type="button"
          onClick={onGoBack}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ delay: 1.15, duration: 0.3 }}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2 font-mono text-xs tracking-wider text-white/85 backdrop-blur-sm transition-colors hover:border-[#c8283e]/70 hover:bg-black/80 hover:text-white"
        >
          <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
          Go back
        </motion.button>
      </div>
    </motion.div>
  );
}
