"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Atom,
  BookOpen,
  Building2,
  Clock,
  FileCheck2,
  FlaskConical,
  GraduationCap,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACADEMIC_JOURNEY_TABS,
  type AcademicFeatureIconKey,
  type AcademicTabIconKey,
} from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

interface AcademicJourneyTabsProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

interface IndicatorBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
  direction: "left" | "right";
  instant: boolean;
}

const LEAD_EDGE = {
  duration: 0.32,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

const TRAIL_EDGE = {
  duration: 0.44,
  delay: 0.05,
  ease: [0.22, 1, 0.36, 1] as const,
};

const TAB_ICONS: Record<AcademicTabIconKey, typeof GraduationCap> = {
  graduation: GraduationCap,
  school: Building2,
  flask: FlaskConical,
};

const FEATURE_ICONS: Record<AcademicFeatureIconKey, typeof BookOpen> = {
  "book-open": BookOpen,
  clock: Clock,
  trophy: Trophy,
  "file-check": FileCheck2,
  target: Target,
  users: Users,
  atom: Atom,
  "trending-up": TrendingUp,
};

export function AcademicJourneyTabs({
  eyebrow,
  title,
  description,
}: AcademicJourneyTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(ACADEMIC_JOURNEY_TABS[0].id);
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const currentIndex = Math.max(
    0,
    ACADEMIC_JOURNEY_TABS.findIndex((t) => t.id === activeId)
  );
  const currentTab = ACADEMIC_JOURNEY_TABS[currentIndex];

  const measureTab = useCallback((id: string): Omit<IndicatorBox, "direction" | "instant"> | null => {
    const rail = railRef.current;
    const btn = tabRefs.current[id];
    if (!rail || !btn) return null;
    const railRect = rail.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    return {
      left: btnRect.left - railRect.left - rail.clientLeft,
      right: Math.max(0, railRect.right - rail.clientLeft - btnRect.right),
      top: btnRect.top - railRect.top - rail.clientTop,
      bottom: Math.max(0, railRect.bottom - rail.clientTop - btnRect.bottom),
    };
  }, []);

  useEffect(() => {
    const syncInstant = () => {
      const rect = measureTab(activeId);
      if (!rect) return;
      setIndicator((prev) => ({
        ...rect,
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
        ...rect,
        direction,
        instant: false,
      });
    }
  };

  const indicatorTransition =
    !indicator || indicator.instant || prefersReducedMotion
      ? { duration: 0 }
      : indicator.direction === "right"
        ? {
            right: LEAD_EDGE,
            left: TRAIL_EDGE,
            top: LEAD_EDGE,
            bottom: LEAD_EDGE,
          }
        : {
            left: LEAD_EDGE,
            right: TRAIL_EDGE,
            top: LEAD_EDGE,
            bottom: LEAD_EDGE,
          };

  const showHeader = Boolean(title);

  return (
    <section
      aria-labelledby="academic-journey-heading"
      className="relative overflow-hidden bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {showHeader ? (
            <div className="mx-auto mb-8 max-w-2xl text-center">
              {eyebrow && (
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#B90016]">
                  {eyebrow}
                </p>
              )}
              <h2
                id="academic-journey-heading"
                className="font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                {title}
              </h2>
              {description && (
                <p className="mt-3 text-[15px] leading-[1.78] text-[#5C5852] sm:text-base">
                  {description}
                </p>
              )}
            </div>
          ) : (
            <h2 id="academic-journey-heading" className="sr-only">
              Academic Learning Journey
            </h2>
          )}

          {/* Centered Glassmorphism Segmented Navigation */}
          <div className="flex justify-center">
            <div
              ref={railRef}
              role="tablist"
              aria-label="Academic learning stages"
              className="relative inline-flex w-full flex-col rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5]/90 p-1.5 shadow-[0_10px_28px_-14px_rgba(28,27,25,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:w-auto sm:flex-row sm:items-center sm:rounded-full"
            >
              {indicator && (
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    left: indicator.left,
                    right: indicator.right,
                    top: indicator.top,
                    bottom: indicator.bottom,
                  }}
                  transition={indicatorTransition}
                  className="pointer-events-none absolute z-0 transform-gpu rounded-xl bg-gradient-to-r from-[#8E0012] to-[#B90016] shadow-[0_8px_20px_-6px_rgba(185,0,22,0.42),inset_0_1px_0_rgba(255,255,255,0.22)] will-change-[left,right,top,bottom] sm:rounded-full"
                />
              )}

              {ACADEMIC_JOURNEY_TABS.map((stage, idx) => {
                const isSelected = stage.id === activeId;
                const TabIcon = TAB_ICONS[stage.tabIcon];
                const nextIsSelected =
                  ACADEMIC_JOURNEY_TABS[idx + 1]?.id === activeId;
                const showDivider =
                  idx < ACADEMIC_JOURNEY_TABS.length - 1 &&
                  !isSelected &&
                  !nextIsSelected;

                return (
                  <div
                    key={stage.id}
                    className="flex w-full items-center sm:w-auto"
                  >
                    <button
                      ref={(el) => {
                        tabRefs.current[stage.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectTab(stage.id, idx)}
                      className={`relative z-10 inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 font-heading text-sm transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016] sm:w-auto sm:rounded-full sm:px-6 sm:py-2.5 sm:text-[15px] ${
                        isSelected
                          ? "font-semibold text-white"
                          : "font-medium text-[#1C1B19] hover:text-[#B90016]"
                      }`}
                    >
                      {!indicator && isSelected && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-[#8E0012] to-[#B90016] shadow-[0_8px_20px_-6px_rgba(185,0,22,0.42)] sm:rounded-full"
                        />
                      )}
                      <TabIcon
                        className={`relative z-10 h-4 w-4 shrink-0 ${
                          isSelected ? "text-white" : "text-[#5C5852]"
                        }`}
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span className="relative z-10">{stage.tabLabel}</span>
                    </button>

                    {showDivider && (
                      <span
                        aria-hidden="true"
                        className="hidden h-4 w-px shrink-0 bg-[#E6E0D6] sm:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Two-Column Content: Offset Framed Photo + Premium Ivory Card */}
        <div className="mt-9 grid items-center gap-8 sm:mt-11 lg:grid-cols-12 lg:gap-10">
          {/* Left Image Container with Offset Burgundy Frame */}
          <div className="relative px-1.5 py-2 lg:col-span-6 lg:px-2">
            {/* Subtle outer curved accent line on the left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-1 top-1/2 hidden h-[68%] w-16 -translate-y-1/2 -rotate-[8deg] rounded-l-[40px] border-l-[1.5px] border-[#B90016]/40 sm:block"
            />
            {/* Deep Chate red offset background frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -rotate-[2.2deg] rounded-[30px] bg-gradient-to-br from-[#B90016] to-[#8E0012] shadow-[0_18px_36px_-16px_rgba(142,0,18,0.4)]"
            />

            {/* Foreground photo with crisp white rounded border */}
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[26px] border-[5px] border-white bg-white shadow-[0_22px_48px_-20px_rgba(32,20,24,0.28)]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0.25, scale: prefersReducedMotion ? 1 : 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentTab.image.src}
                    alt={currentTab.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Information Card */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] p-6 shadow-[0_14px_34px_-22px_rgba(28,27,25,0.16)] sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  {/* Eyebrow + fine horizontal rule */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B90016]">
                      {currentTab.grades}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1.5px] w-14 rounded-full bg-[#B90016]/65"
                    />
                  </div>

                  {/* Two-line main heading with Chate red accent phrase */}
                  <h3 className="mt-3.5 font-heading text-xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#1C1B19] sm:text-[1.65rem] lg:text-[1.85rem]">
                    {currentTab.headlineLead}
                    <br />
                    <span className="text-[#B90016]">
                      {currentTab.headlineAccent}
                    </span>
                  </h3>

                  {/* Supporting description */}
                  <p className="mt-3.5 max-w-lg text-sm leading-[1.75] text-[#5C5852] sm:text-[15px]">
                    {currentTab.summary}
                  </p>

                  {/* Thin horizontal divider */}
                  <div
                    aria-hidden="true"
                    className="my-6 h-px w-full bg-[#E6E0D6]"
                  />

                  {/* Three feature rows with circular blush-red icon backgrounds */}
                  <ul className="space-y-3.5">
                    {currentTab.highlights.map((item, idx) => {
                      const iconKey = currentTab.highlightIcons[idx] ?? "book-open";
                      const FeatureIcon = FEATURE_ICONS[iconKey];
                      return (
                        <li
                          key={item}
                          className="flex items-center gap-3.5 text-sm font-medium text-[#1C1B19] sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FCEBED] text-[#B90016]"
                          >
                            <FeatureIcon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                          </span>
                          <span>{item}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Shared Chate primary CTA button */}
                  <div className="mt-7">
                    <CTAButton
                      href={currentTab.ctaHref}
                      className="w-full sm:w-auto"
                    >
                      {currentTab.ctaLabel}
                    </CTAButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
