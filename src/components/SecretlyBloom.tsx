"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { classifyResponse, type EndingKind } from "@/lib/response";
import { FloatingDoodles } from "./Doodles";
import { IntroPage } from "./IntroPage";
import { ConfessionPage } from "./ConfessionPage";
import { NormalEnding } from "./NormalEndings";
import { HorrorEnding } from "./HorrorEnding";

type Stage = "intro" | "confession" | "ending";

export function SecretlyBloom() {
  const [stage, setStage] = useState<Stage>("intro");
  const [curious, setCurious] = useState(false);
  const [ending, setEnding] = useState<EndingKind | null>(null);

  const reset = () => {
    setStage("intro");
    setCurious(false);
    setEnding(null);
  };

  const handleBegin = (choice: "yes" | "what") => {
    setCurious(choice === "what");
    setStage("confession");
  };

  const handleSubmit = (response: string) => {
    const result = classifyResponse(response);
    setEnding(result);
    setStage("ending");
  };

  return (
    <div className="desk-background relative min-h-svh w-full">
      <FloatingDoodles />

      <main className="notebook-sheet relative mx-auto flex min-h-svh w-full max-w-[780px] flex-col items-center justify-center px-3 py-12 shadow-[0_0_60px_-10px_rgba(154,85,114,0.22)] sm:px-8 sm:py-16">
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <IntroPage key="intro" onBegin={handleBegin} />
          )}

          {stage === "confession" && (
            <ConfessionPage
              key="confession"
              curious={curious}
              onBack={reset}
              onSubmit={handleSubmit}
            />
          )}

          {stage === "ending" && ending && ending !== "horror" && (
            <NormalEnding
              key={`ending-${ending}`}
              kind={ending}
              onRestart={reset}
              onRetry={() => setStage("confession")}
            />
          )}
        </AnimatePresence>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.9 }}
          className="font-note relative z-10 mt-10 text-center text-xs text-ink-soft"
        >
          made with ♡ and a little too much nervous energy
        </motion.footer>
      </main>

      <AnimatePresence>
        {stage === "ending" && ending === "horror" && (
          <HorrorEnding key="horror" onGoBack={reset} />
        )}
      </AnimatePresence>
    </div>
  );
}
