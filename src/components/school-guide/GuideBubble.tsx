"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { bubbleVariants } from "./guide-animations";
import { GUIDE_GREETING } from "./guide-content";

interface GuideBubbleProps {
  onStartTour: () => void;
  onDismiss: () => void;
}

/**
 * Simplified, low-friction greeting bubble with one primary CTA and one clear dismiss action.
 */
export function GuideBubble({ onStartTour, onDismiss }: GuideBubbleProps) {
  return (
    <motion.div
      variants={bubbleVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-label="Chate School Guide greeting"
      className="relative mb-2.5 w-[290px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E6E8EC] bg-white p-4 text-left shadow-lg sm:w-[316px]"
    >
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEBED] px-2.5 py-0.5 text-xs font-bold text-[#B90016]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#B90016]"
          aria-hidden="true"
        />
        Chate Guide
      </span>

      <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#15171D]">
        {GUIDE_GREETING}
      </p>

      {/* Single clear primary action + single clear dismiss button */}
      <div className="mt-3.5 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onStartTour}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#B90016] bg-[#B90016] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8E0012]"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Show me around
        </button>

        <button
          type="button"
          onClick={onDismiss}
          className="rounded-full border border-[#CFD3DC] bg-white px-4 py-2 text-xs font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
        >
          Not now
        </button>
      </div>

      {/* Speech bubble pointer toward owl below-right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 right-10 h-3.5 w-3.5 rotate-45 border-b border-r border-[#E6E8EC] bg-white"
      />
    </motion.div>
  );
}
