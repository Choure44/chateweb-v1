"use client";

import { motion } from "framer-motion";
import { Compass, MessageCircle, X } from "lucide-react";
import { bubbleVariants } from "./guide-animations";
import { GUIDE_GREETING } from "./guide-content";

interface GuideBubbleProps {
  onStartTour: () => void;
  onOpenGuide: () => void;
  onSkip: () => void;
  onClose: () => void;
}

export function GuideBubble({
  onStartTour,
  onOpenGuide,
  onSkip,
  onClose,
}: GuideBubbleProps) {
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
      {/* Top row: subtle label + Close control */}
      <div className="flex items-start justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEBED] px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#B90016]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#B90016]"
            aria-hidden="true"
          />
          Chate Guide
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close welcome message"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#6E7482] transition-colors hover:bg-[#F7F7F8] hover:text-[#15171D]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Greeting copy */}
      <p className="mt-2.5 text-[13.5px] font-medium leading-relaxed text-[#15171D]">
        {GUIDE_GREETING}
      </p>

      {/* Primary actions */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onStartTour}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#B90016] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8E0012]"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Show me around
        </button>

        <button
          type="button"
          onClick={onOpenGuide}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#CFD3DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Ask guide
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="ml-auto px-1.5 py-1 text-xs font-semibold text-[#6E7482] transition-colors hover:text-[#15171D]"
        >
          Skip
        </button>
      </div>

      {/* Speech bubble pointer arrow toward owl below-right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 right-10 h-3.5 w-3.5 rotate-45 border-b border-r border-[#E6E8EC] bg-white"
      />
    </motion.div>
  );
}
