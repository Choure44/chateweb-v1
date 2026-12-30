"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ACADEMIC_JOURNEY_TABS } from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

interface AcademicJourneyTabsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function AcademicJourneyTabs({
  eyebrow = "Academic Learning Journey",
  title = "Three distinct stages. One uninterrupted path to readiness.",
  description = "Explore how teaching depth, assessment cadence, and competitive exam guidance evolve from Class 5 through Junior College Science.",
}: AcademicJourneyTabsProps) {
  const [activeId, setActiveId] = useState(ACADEMIC_JOURNEY_TABS[0].id);
  const currentTab =
    ACADEMIC_JOURNEY_TABS.find((t) => t.id === activeId) ??
    ACADEMIC_JOURNEY_TABS[0];

  return (
    <section
      aria-labelledby="academic-journey-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="h-0.5 w-7 rounded-full bg-[#B90016]"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[#B90016]">
                {eyebrow}
              </span>
            </div>
            <h2
              id="academic-journey-heading"
              className="font-heading text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#B90016] sm:text-3xl lg:text-[2.2rem]"
            >
              {title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.82] text-[#5C5852] sm:text-base">
              {description}
            </p>
          </div>

          {/* Clean underline tabs with smooth sliding crimson indicator (video Academic Structure style) */}
          <div
            role="tablist"
            aria-label="Academic learning stages"
            className="no-scrollbar -mx-4 mt-8 flex flex-nowrap gap-6 overflow-x-auto border-b border-[#E6E0D6] px-4 sm:mx-0 sm:gap-10 sm:overflow-visible sm:px-0"
          >
            {ACADEMIC_JOURNEY_TABS.map((stage) => {
              const isSelected = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(stage.id)}
                  className={`relative inline-flex shrink-0 items-baseline gap-2 whitespace-nowrap pb-3.5 text-sm font-medium transition-colors duration-200 sm:text-base ${
                    isSelected
                      ? "font-semibold text-[#B90016]"
                      : "text-[#5C5852] hover:text-[#1C1B19]"
                  }`}
                >
                  <span>{stage.tabLabel}</span>
                  <span
                    className={`text-xs ${
                      isSelected ? "text-[#B90016]/85" : "text-[#5C5852]/75"
                    }`}
                  >
                    {stage.grades}
                  </span>
                  {isSelected && (
                    <motion.span
                      layoutId="academic-stage-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-px h-[2.5px] rounded-full bg-[#B90016]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Stage Content Panel */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* Left Photography Frame */}
              <div className="relative min-h-[260px] bg-[#F3EFE9] sm:min-h-[340px] lg:col-span-6">
                <Image
                  src={currentTab.image.src}
                  alt={currentTab.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>

              {/* Right Stage Narrative */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#FBF0F1] px-3 py-1 text-xs font-semibold text-[#B90016]">
                    {currentTab.grades} · {currentTab.tabLabel}
                  </span>

                  <h3 className="mt-4 font-editorial text-2xl font-medium leading-snug text-[#1C1B19] sm:text-3xl">
                    {currentTab.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C5852] sm:text-base">
                    {currentTab.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E6E0D6] pt-5">
                    {currentTab.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#1C1B19]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B90016]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-[#E6E0D6] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-semibold text-[#5C5852]">
                    {currentTab.outcomes}
                  </p>
                  <CTAButton
                    href={currentTab.ctaHref}
                    className="w-full sm:w-auto"
                  >
                    {currentTab.ctaLabel}
                  </CTAButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
