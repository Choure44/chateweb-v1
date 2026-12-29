"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  X,
} from "lucide-react";
import { ONBOARDING_TOUR_STEPS } from "./guide-content";
import { GUIDE_EASE, panelVariants } from "./guide-animations";

interface GuideOnboardingProps {
  onComplete: () => void;
  onSkip: () => void;
  onOpenPanel: () => void;
}

export function GuideOnboarding({
  onComplete,
  onSkip,
  onOpenPanel,
}: GuideOnboardingProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const totalSteps = ONBOARDING_TOUR_STEPS.length;
  const currentStep = ONBOARDING_TOUR_STEPS[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  return (
    <motion.div
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-label="Guided website tour"
      className="mb-3 w-[356px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white text-left shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E6E8EC] bg-[#FDF4F5] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B90016] text-white">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-heading text-xs font-extrabold text-[#15171D]">
              Guided Website Tour
            </p>
            <p className="text-[11px] font-medium text-[#525866]">
              Step {currentStep.stepNumber} of {totalSteps}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onSkip}
            className="rounded-lg px-2 py-1 text-xs font-semibold text-[#525866] transition-colors hover:bg-white hover:text-[#15171D]"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={onSkip}
            aria-label="Close guided tour"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#525866] transition-colors hover:bg-white hover:text-[#15171D]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress dots strip */}
      <div className="flex gap-1.5 bg-white px-4 pt-3.5">
        {ONBOARDING_TOUR_STEPS.map((step, idx) => (
          <button
            key={step.id}
            type="button"
            onClick={() => setStepIndex(idx)}
            aria-label={`Go to tour step ${step.stepNumber}: ${step.title}`}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx <= stepIndex ? "bg-[#B90016]" : "bg-[#E6E8EC]"
            }`}
          />
        ))}
      </div>

      {/* Animated step content */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: GUIDE_EASE }}
          >
            <h3 className="font-heading text-base font-extrabold text-[#15171D]">
              {currentStep.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#3F4552] sm:text-[13px]">
              {currentStep.description}
            </p>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#F2CFD4] bg-[#FDF4F5] px-3 py-2 text-[11.5px] font-semibold text-[#8E0012]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#B90016]" aria-hidden="true" />
              <span>{currentStep.highlight}</span>
            </div>

            <div className="mt-3">
              <Link
                href={currentStep.href}
                onClick={onComplete}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B90016] transition-colors hover:text-[#8E0012] hover:underline"
              >
                {currentStep.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer navigation */}
      <div className="flex items-center justify-between gap-2 border-t border-[#E6E8EC] bg-[#F7F7F8] px-4 py-3">
        <button
          type="button"
          onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
          disabled={isFirst}
          className="inline-flex items-center gap-1 rounded-full border border-[#CFD3DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back
        </button>

        <div className="flex items-center gap-2">
          {isLast ? (
            <>
              <button
                type="button"
                onClick={onOpenPanel}
                className="rounded-full border border-[#CFD3DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
              >
                Open Q&amp;A
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="inline-flex items-center gap-1 rounded-full bg-[#B90016] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8E0012]"
              >
                Finish Tour
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() =>
                setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))
              }
              className="inline-flex items-center gap-1 rounded-full bg-[#B90016] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8E0012]"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
