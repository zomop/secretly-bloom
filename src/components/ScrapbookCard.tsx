"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function ScrapbookCard({
  children,
  tilt = -0.8,
  tape = "top",
  className = "",
}: {
  children: ReactNode;
  tilt?: number;
  tape?: "top" | "corner" | "none";
  className?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24, scale: 0.97, rotate: tilt * 2 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: tilt }}
      exit={{ opacity: 0, y: -18, scale: 0.98, rotate: tilt * 0.4 }}
      transition={{ type: "spring", stiffness: 170, damping: 20 }}
      className={`scrapbook-card relative mx-auto w-full max-w-[540px] rounded-[26px] px-5 py-9 sm:px-10 sm:py-11 ${className}`}
    >
      {tape === "top" && (
        <div
          className="washi-tape absolute -top-3.5 left-1/2 h-7 w-24 -translate-x-1/2 -rotate-2 sm:w-28"
          aria-hidden="true"
        />
      )}
      {tape === "corner" && (
        <div
          className="washi-tape washi-tape-mint absolute -top-3 right-6 h-6 w-20 rotate-6"
          aria-hidden="true"
        />
      )}
      {children}
    </motion.section>
  );
}
