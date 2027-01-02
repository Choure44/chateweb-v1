"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Users,
} from "lucide-react";
import { CHATE_PHILOSOPHY } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

const HERITAGE_ICONS = [BookOpen, GraduationCap, Users] as const;

type AudienceKey = "parents" | "students";

const EASE = [0.37, 0, 0.22, 1] as const;
const AUTO_ADVANCE_MS = 7000;
const REDUCED_MOTION_ADVANCE_MS = 7000;
const SLIDE_DURATION_S = 1.25;
const CLONE_SNAP_FALLBACK_MS = 1600;
const COUNT_DURATION_MS = 1300;

type HeritageCounter =
  | { type: "number"; target: number }
  | { type: "range"; startTarget: number; endTarget: number }
  | { type: "suffix"; target: number; suffix: string };

function formatHeritageCounter(counter: HeritageCounter, eased: number): string {
  if (counter.type === "number") {
    return String(Math.round(counter.target * eased));
  }
  if (counter.type === "range") {
    const start = Math.round(counter.startTarget * eased);
    const end = Math.round(counter.endTarget * eased);
    return `${start} – ${end}`;
  }
  return `${Math.round(counter.target * eased)}${counter.suffix}`;
}

export function EditorialPhilosophy() {
  const prefersReducedMotion = useReducedMotion();
  const [audience, setAudience] = useState<AudienceKey>("parents");
  const [trackIndex, setTrackIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [countProgress, setCountProgress] = useState(1);
  const [statsNode, setStatsNode] = useState<HTMLDListElement | null>(null);
  const wasStatsVisibleRef = useRef(false);
  const countRafRef = useRef<number>(0);

  const activeCopy = CHATE_PHILOSOPHY.audiences[audience];
  const totalSlides = CHATE_PHILOSOPHY.slides.length;
  const slidesWithClone = [
    ...CHATE_PHILOSOPHY.slides,
    CHATE_PHILOSOPHY.slides[0],
  ];

  const snapBackToStart = useCallback(() => {
    setIsResetting(true);
    setTrackIndex(0);
  }, []);

  const handleSelectAudience = (key: AudienceKey) => {
    setAudience(key);
    setIsResetting(false);
    setTrackIndex(key === "parents" ? 0 : 1);
  };

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!isResetting) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsResetting(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isResetting]);

  useEffect(() => {
    if (isResetting || isTabHidden) return;

    if (prefersReducedMotion) {
      const timer = window.setTimeout(() => {
        setTrackIndex((prev) => (prev + 1) % totalSlides);
      }, REDUCED_MOTION_ADVANCE_MS);
      return () => window.clearTimeout(timer);
    }

    if (trackIndex >= totalSlides) {
      const fallbackTimer = window.setTimeout(
        snapBackToStart,
        CLONE_SNAP_FALLBACK_MS
      );
      return () => window.clearTimeout(fallbackTimer);
    }

    const timer = window.setTimeout(() => {
      setTrackIndex((prev) => Math.min(prev + 1, totalSlides));
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [
    trackIndex,
    isResetting,
    prefersReducedMotion,
    isTabHidden,
    totalSlides,
    snapBackToStart,
  ]);

  useEffect(() => {
    if (!statsNode) return;

    const startCounting = () => {
      window.cancelAnimationFrame(countRafRef.current);
      setCountProgress(0);
      const startTime = performance.now();

      const tick = (now: number) => {
        const t = Math.min((now - startTime) / COUNT_DURATION_MS, 1);
        const eased = 1 - (1 - t) * (1 - t);
        setCountProgress(eased);
        if (t < 1) {
          countRafRef.current = window.requestAnimationFrame(tick);
        }
      };

      countRafRef.current = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.intersectionRatio >= 0.2 && !wasStatsVisibleRef.current) {
          wasStatsVisibleRef.current = true;
          startCounting();
        } else if (entry.intersectionRatio === 0) {
          wasStatsVisibleRef.current = false;
          window.cancelAnimationFrame(countRafRef.current);
          setCountProgress(0);
        }
      },
      { threshold: [0, 0.2] }
    );

    observer.observe(statsNode);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(countRafRef.current);
      wasStatsVisibleRef.current = false;
    };
  }, [statsNode]);

  return (
    <section
      aria-labelledby="chate-philosophy-heading"
      className="border-b border-[#E6E0D6] bg-[#FAF8F5] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Manifesto & Verified Heritage Strip */}
          <Reveal className="lg:col-span-5">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#B90016]">
              {CHATE_PHILOSOPHY.eyebrow}
            </p>

            <h2
              id="chate-philosophy-heading"
              className="font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
            >
              {CHATE_PHILOSOPHY.title}
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-[#5C5852] sm:text-base">
              {CHATE_PHILOSOPHY.intro}
            </p>

            {/* Verified Institutional Heritage Facts */}
            <dl
              ref={setStatsNode}
              className="mt-8 grid grid-cols-1 divide-y divide-[#E6E0D6] border-t border-[#E6E0D6] pt-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {CHATE_PHILOSOPHY.heritageFacts.map((fact, index) => {
                const Icon = HERITAGE_ICONS[index] ?? BookOpen;
                const paddingClass =
                  index === 0
                    ? "pb-4 sm:pb-0 sm:pr-4 xl:pr-5"
                    : index === 1
                      ? "py-4 sm:py-0 sm:px-4 xl:px-5"
                      : "pt-4 sm:pt-0 sm:pl-4 xl:pl-5";

                return (
                  <div key={fact.figure} className={paddingClass}>
                    <span
                      aria-hidden="true"
                      className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5E4E7] text-[#7A1D2B]"
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <dt
                      aria-label={fact.figure}
                      className="whitespace-nowrap font-heading text-2xl font-semibold text-[#B90016] tabular-nums lg:text-[1.4rem] xl:text-[1.65rem]"
                    >
                      {countProgress >= 1
                        ? fact.figure
                        : formatHeritageCounter(fact.counter, countProgress)}
                    </dt>
                    <dd className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">
                      {fact.label}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>

          {/* Right Dual-Audience Card + Compact 7-Second Automatic Image Slider */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-[#E6E0D6] bg-white p-5 shadow-xs sm:p-6">
              {/* Glassmorphism Equal-Width Segmented Pill Toggle */}
              <div className="border-b border-[#E6E0D6]/80 pb-4">
                <div
                  role="tablist"
                  aria-label="Perspective switcher"
                  className="relative grid w-full grid-cols-2 rounded-full border border-[#E6E0D6]/90 bg-[#FAF8F5]/85 p-1.5 shadow-[0_10px_28px_-14px_rgba(28,27,25,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ x: audience === "parents" ? "0%" : "100%" }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="pointer-events-none absolute inset-y-1.5 left-1.5 z-0 w-[calc(50%-0.375rem)] transform-gpu rounded-full bg-gradient-to-r from-[#8E0823] via-[#A60E2B] to-[#B51432] shadow-[0_8px_20px_-6px_rgba(142,8,35,0.52),inset_0_1px_0_rgba(255,255,255,0.22)] will-change-transform"
                  />
                  {(["parents", "students"] as const).map((key) => {
                    const isSelected = audience === key;
                    const TabIcon = key === "parents" ? Users : GraduationCap;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => handleSelectAudience(key)}
                        className={`relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2.5 font-heading text-sm transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E0E2A] sm:px-5 sm:text-[15px] ${
                          isSelected
                            ? "font-semibold text-white"
                            : "font-medium text-[#221F26] hover:text-[#9E0E2A]"
                        }`}
                      >
                        <TabIcon
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? "text-white" : "text-[#3F3B44]"
                          }`}
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <span>{CHATE_PHILOSOPHY.audiences[key].tabLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Middle Band: Restored Heading & Summary alongside Compact 7s Slider */}
              <div className="grid items-center gap-5 pt-6 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={audience}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <h3 className="font-heading text-lg font-semibold leading-snug text-[#1C1B19] sm:text-xl">
                        {activeCopy.headline}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.78] text-[#5C5852]">
                        {activeCopy.summary}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Persistent 7-second slider (outside AnimatePresence so tab switches never reset it) */}
                <div className="mx-auto w-full max-w-[320px] sm:col-span-5 sm:max-w-none">
                  <div
                    aria-roledescription="carousel"
                    aria-label="Campus mentorship and student life photographs"
                    className="relative overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#F3EFE9]"
                  >
                    <motion.div
                      className="flex w-full transform-gpu will-change-transform"
                      animate={{ x: `-${trackIndex * 100}%` }}
                      transition={
                        isResetting || prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: SLIDE_DURATION_S, ease: EASE }
                      }
                      onAnimationComplete={() => {
                        if (trackIndex === totalSlides) {
                          snapBackToStart();
                        }
                      }}
                    >
                      {slidesWithClone.map((slide, idx) => {
                        const isClone = idx === totalSlides;
                        return (
                          <div
                            key={isClone ? `${slide.id}-clone` : slide.id}
                            aria-hidden={isClone || undefined}
                            className="relative aspect-[4/3] w-full shrink-0"
                          >
                            <Image
                              src={slide.image.src}
                              alt={isClone ? "" : slide.image.alt}
                              fill
                              loading="eager"
                              quality={90}
                              sizes="(max-width: 640px) 320px, (max-width: 1024px) 280px, 260px"
                              className={`object-cover ${slide.objectPosition}`}
                            />
                          </div>
                        );
                      })}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom Band: Restored Checkmark Points & CTA Link */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${audience}-points`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ul className="mt-5 space-y-2.5 border-t border-[#E6E0D6] pt-5">
                    {activeCopy.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#1C1B19]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B90016]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <Link
                      href={activeCopy.ctaHref}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B90016] transition-colors hover:text-[#8E0012] hover:underline underline-offset-4"
                    >
                      {activeCopy.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
