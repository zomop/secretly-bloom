"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { assetPath } from "@/lib/paths";

type DoodleProps = {
  className?: string;
  color?: string;
};

export function FlowerDoodle({ className = "", color = "#e790b2" }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <g stroke="#9c627a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 18c-4-10 5-14 7-7 2-7 11-3 7 7 8-2 11 7 3 9 7 5 1 13-7 9 0 8-10 9-10 1-1 8-11 7-10-1-8 4-14-4-7-9-8-2-5-11 3-9-2-7 7-11 7-7Z" fill={color} fillOpacity="0.55" />
        <circle cx="24" cy="25" r="4.2" fill="#fff3c9" />
        <path d="M24 21.5v-9M27.5 24l8-3M26 28l6 7M21 28l-6 7M20 24l-8-3" strokeOpacity="0.55" strokeWidth="1" />
      </g>
    </svg>
  );
}

export function StarDoodle({ className = "", color = "#f6bed3" }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 3.5 23.6 15l11.9.4-9.3 7.6 3.4 11.5L20 27.8 10.4 34.5l3.4-11.5-9.3-7.6L16.4 15 20 3.5Z"
        fill={color}
        fillOpacity="0.65"
        stroke="#a66c84"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartDoodle({ className = "", color = "#f299ba" }: DoodleProps) {
  return (
    <svg viewBox="0 0 36 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 30S3.5 21.4 3.5 11.7C3.5 6.7 7.2 3.5 11.5 3.5c3.3 0 5.7 1.9 6.5 4.2.8-2.3 3.2-4.2 6.5-4.2 4.3 0 8 3.2 8 8.2C32.5 21.4 18 30 18 30Z"
        fill={color}
        stroke="#a9607e"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M9.5 11c.4-2 1.8-3.3 3.5-3.5" stroke="#fff6f9" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SparkleDoodle({ className = "", color = "#e8a2be" }: DoodleProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2c1.2 7.4 5 11.2 13 14-8 2.8-11.8 6.6-13 14-1.2-7.4-5-11.2-13-14C11 13.2 14.8 9.4 16 2Z"
        fill={color}
        fillOpacity="0.7"
        stroke="#a66c84"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PixelBunny({
  className = "",
  size = 180,
  priority = false,
}: {
  className?: string;
  size?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src={assetPath("/images/bunny.png")}
      alt="A cute pink pixel-art bunny"
      width={590}
      height={433}
      priority={priority}
      draggable={false}
      className={className}
      style={{ width: size, height: "auto" }}
    />
  );
}

/** Ambient hand-drawn decorations that float gently around the notebook. */
export function FloatingDoodles() {
  const items = [
    { id: "flower-tl", className: "left-[3%] top-[8%] w-10 sm:w-14", delay: 0, duration: 6.5, node: <FlowerDoodle className="w-full -rotate-12" /> },
    { id: "star-tr", className: "right-[4%] top-[11%] w-8 sm:w-11", delay: 0.8, duration: 7.2, node: <StarDoodle className="w-full rotate-12" /> },
    { id: "heart-ml", className: "left-[2%] top-[52%] w-7 sm:w-9", delay: 1.4, duration: 5.8, node: <HeartDoodle className="w-full -rotate-6" /> },
    { id: "sparkle-mr", className: "right-[3%] top-[45%] w-6 sm:w-8", delay: 0.4, duration: 6.2, node: <SparkleDoodle className="w-full" /> },
    { id: "flower-bl", className: "left-[5%] bottom-[10%] w-9 sm:w-12", delay: 1, duration: 7.6, node: <FlowerDoodle className="w-full rotate-6" color="#f4b8ce" /> },
    { id: "star-br", className: "right-[6%] bottom-[12%] w-8 sm:w-10", delay: 1.8, duration: 6.8, node: <StarDoodle className="w-full -rotate-12" color="#ffd5e4" /> },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className={`absolute ${item.className}`}
          animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }}
          transition={{ duration: item.duration, delay: item.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.node}
        </motion.div>
      ))}

      {/* Tiny pixel bunnies peeking from the corners of the desk */}
      <motion.div
        className="absolute -right-3 bottom-[24%] hidden opacity-85 sm:block md:right-[3%]"
        animate={{ y: [0, -10, 0], rotate: [-6, -3, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <PixelBunny size={96} className="h-auto select-none" />
      </motion.div>
      <motion.div
        className="absolute -left-4 top-[28%] hidden opacity-75 lg:block"
        animate={{ y: [0, 8, 0], rotate: [8, 12, 8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <PixelBunny size={72} className="h-auto select-none" />
      </motion.div>
    </div>
  );
}

/** Floating hearts and flower petals for the happy ending. */
export function CelebrationParticles({ count = 18 }: { count?: number }) {
  const particles = Array.from({ length: count }, (_, i) => {
    const isHeart = i % 3 === 0;
    const isFlower = i % 3 === 1;
    return {
      id: i,
      left: `${(i * 37 + 11) % 94 + 3}%`,
      delay: (i % 7) * 0.35,
      duration: 4.5 + (i % 5) * 0.8,
      size: 18 + (i % 4) * 8,
      drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 8),
      node: isHeart ? (
        <HeartDoodle className="w-full" color={i % 2 ? "#f69ab9" : "#ffb7ce"} />
      ) : isFlower ? (
        <FlowerDoodle className="w-full" color="#f9bed2" />
      ) : (
        <StarDoodle className="w-full" color="#ffd6e5" />
      ),
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-[105%]"
          style={{ left: p.left, width: p.size }}
          initial={{ y: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: [-40, -520, -920],
            x: [0, p.drift, -p.drift],
            opacity: [0, 0.95, 0.95, 0],
            rotate: [0, p.drift * 2, -p.drift],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          {p.node}
        </motion.div>
      ))}
    </div>
  );
}
