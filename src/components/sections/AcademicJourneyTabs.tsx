"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ACADEMIC_JOURNEY_TABS } from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

interface AcademicJourneyTabsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

interface IndicatorState {
  left: number;
  right: number;
  direction: "left" | "right";
  instant: boolean;
}

const LEAD_EDGE = {
  duration: 0.34,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

const TRAIL_EDGE = {
  duration: 0.46,
  delay: 0.055,
  ease: [0.22, 1, 0.36, 1] as const,
};

const GLASS_PILL_CLASSES =
  "rounded-xl border border-white/90 bg-gradient-to-b from-white/85 to-[#FBF0F1]/75 shadow-[0_6px_18px_-6px_rgba(185,0,22,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] ring-1 ring-[#B90016]/15 backdrop-blur-xl";

export function AcademicJourneyTabs({
  eyebrow = "Academic Learning Journey",
  title = "Three distinct stages. One uninterrupted path to readiness.",
  description = "Explore how teaching depth, assessment cadence, and competitive exam guidance evolve from Class 5 through Junior College Science.",
}: AcademicJourneyTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(ACADEMIC_JOURNEY_TABS[0].id);
  const [indicator, setIndicator] = useState<IndicatorState | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const currentIndex = Math.max(
    0,
    ACADEMIC_JOURNEY_TABS.findIndex((t) => t.id === activeId)
  );
  const currentTab = ACADEMIC_JOURNEY_TABS[currentIndex];

  const measureTab = useCallback(
    (id: string): { left: number; right: number } | null => {
      const rail = railRef.current;
      const btn = tabRefs.current[id];
      if (!rail || !btn) return null;
      return {
        left: btn.offsetLeft,
        right: Math.max(0, rail.clientWidth - (btn.offsetLeft + btn.offsetWidth)),
      };
    },
    []
  );

  useEffect(() => {
    const syncInstant = () => {
      const rect = measureTab(activeId);
      if (!rect) return;
      setIndicator((prev) => ({
        left: rect.left,
        right: rect.right,
        direction: prev?.direction ?? "right",
        instant: true,
      }));
    };

    syncInstant();

    const rail = railRef.current;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && rail
        ? new ResizeObserver(syncInstant)
        : null;
    if (resizeObserver && rail) {
      resizeObserver.observe(rail);
    }

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncInstant();
      });
    }

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
    };
  }, [activeId, measureTab]);

  const handleSelectTab = (nextId: string, nextIndex: number) => {
    if (nextId === activeId) return;
    const direction: "left" | "right" =
      nextIndex >= currentIndex ? "right" : "left";
    const rect = measureTab(nextId);
    setActiveId(nextId);
    if (rect) {
      setIndicator({
        left: rect.left,
        right: rect.right,
        direction,
        instant: false,
      });
    }
    const btn = tabRefs.current[nextId];
    btn?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      inline: "nearest",
      block: "nearest",
    });
  };

  const indicatorTransition =
    !indicator || indicator.instant || prefersReducedMotion
      ? { duration: 0 }
      : indicator.direction === "right"
        ? { right: LEAD_EDGE, left: TRAIL_EDGE }
        : { left: LEAD_EDGE, right: TRAIL_EDGE };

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

          {/* Modern frosted glassmorphism sliding tab switcher (fluid leading/trailing edge glide) */}
          <div className="no-scrollbar mt-8 max-w-full overflow-x-auto pb-1 sm:overflow-visible sm:pb-0">
            <div
              ref={railRef}
              role="tablist"
              aria-label="Academic learning stages"
              className="relative inline-flex min-w-max items-center gap-1 rounded-2xl border border-[#E6E0D6]/90 bg-[#F3EFE9]/75 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_24px_-12px_rgba(28,27,25,0.14)] backdrop-blur-md"
            >
              {indicator && (
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ left: indicator.left, right: indicator.right }}
                  transition={indicatorTransition}
                  className={`pointer-events-none absolute inset-y-1.5 z-0 ${GLASS_PILL_CLASSES}`}
                />
              )}

              {ACADEMIC_JOURNEY_TABS.map((stage, idx) => {
                const isSelected = stage.id === activeId;
                return (
                  <button
                    key={stage.id}
                    ref={(el) => {
                      tabRefs.current[stage.id] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectTab(stage.id, idx)}
                    className={`relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016] sm:px-6 sm:py-2.5 sm:text-[15px] ${
                      isSelected
                        ? "font-semibold text-[#B90016]"
                        : "text-[#5C5852] hover:text-[#1C1B19]"
                    }`}
                  >
                    {!indicator && isSelected && (
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 z-0 ${GLASS_PILL_CLASSES}`}
                      />
                    )}
                    <span className="relative z-10">{stage.tabLabel}</span>
                  </button>
                );
              })}
            </div>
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
