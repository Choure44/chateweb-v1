"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CHATE_PHILOSOPHY } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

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
      className="border-b border-[#E6E0D6] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Editorial Manifesto & Verified Heritage Strip */}
          <Reveal className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2.5">
              <span
                className="h-0.5 w-7 rounded-full bg-[#B90016]"
                aria-hidden="true"
              />
              <span className="text-sm font-semibold text-[#B90016]">
                {CHATE_PHILOSOPHY.eyebrow}
              </span>
            </div>

            <h2
              id="chate-philosophy-heading"
              className="font-heading text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#B90016] sm:text-3xl lg:text-[2.25rem]"
            >
              {CHATE_PHILOSOPHY.title}
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-[#5C5852] sm:text-base">
              {CHATE_PHILOSOPHY.intro}
            </p>

            {/* Verified Institutional Heritage Facts */}
            <dl
              ref={setStatsNode}
              className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E6E0D6] pt-8 sm:grid-cols-3 lg:gap-4 xl:gap-6"
            >
              {CHATE_PHILOSOPHY.heritageFacts.map((fact) => (
                <div key={fact.figure}>
                  <dt
                    aria-label={fact.figure}
                    className="whitespace-nowrap font-heading text-2xl font-semibold text-[#B90016] tabular-nums xl:text-[1.75rem]"
                  >
                    {countProgress >= 1
                      ? fact.figure
                      : formatHeritageCounter(fact.counter, countProgress)}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">
                    {fact.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right Dual-Audience Card + Compact 7-Second Automatic Image Slider */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs sm:p-7">
              {/* Tab Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E0D6] pb-3.5">
                <span className="text-xs font-medium text-[#5C5852]">
                  Choose your perspective
                </span>

                <div
                  role="tablist"
                  aria-label="Choose parent or student perspective"
                  className="inline-flex gap-6"
                >
                  {(["parents", "students"] as const).map((key) => {
                    const isSelected = audience === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setAudience(key)}
                        className={`relative pb-2 text-sm font-medium transition-colors duration-200 ${
                          isSelected
                            ? "font-semibold text-[#B90016]"
                            : "text-[#5C5852] hover:text-[#1C1B19]"
                        }`}
                      >
                        {CHATE_PHILOSOPHY.audiences[key].tabLabel}
                        {isSelected && (
                          <motion.span
                            layoutId="philosophy-audience-underline"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-x-0 -bottom-[15px] h-[2.5px] rounded-full bg-[#B90016]"
                            aria-hidden="true"
                          />
                        )}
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
                    className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-1.5 shadow-xs"
                  >
                    <div className="relative overflow-hidden rounded-lg bg-[#F3EFE9]">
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
