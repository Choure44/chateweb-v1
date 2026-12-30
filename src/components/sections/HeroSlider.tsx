"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_SLIDES } from "@/data/home";

const EASE = [0.37, 0, 0.22, 1] as const;
const AUTO_ADVANCE_MS = 10000;
const REDUCED_MOTION_ADVANCE_MS = 10000;
const SLIDE_DURATION_S = 1.65;
const CLONE_SNAP_FALLBACK_MS = 2000;

export function HeroSlider() {
  const prefersReducedMotion = useReducedMotion();
  const [trackIndex, setTrackIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  const totalSlides = HERO_SLIDES.length;
  const slidesWithClone = [...HERO_SLIDES, HERO_SLIDES[0]];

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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Chate Residential School & Jr. College highlights"
      className="relative w-full overflow-hidden border-b border-[#E6E0D6] bg-[#FAF8F5]"
    >
      <h1 className="sr-only">
        Chate Residential School &amp; Jr. College, Chhatrapati Sambhajinagar —
        Classes 5 to 12 Residential School &amp; Jr. College
      </h1>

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
            <Link
              key={isClone ? `${slide.id}-clone` : slide.id}
              href={slide.href}
              aria-hidden={isClone || undefined}
              tabIndex={isClone ? -1 : undefined}
              aria-label={isClone ? undefined : slide.ariaLabel}
              className="relative block aspect-[1920/694] w-full shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B90016]"
            >
              <Image
                src={slide.image.src}
                alt={isClone ? "" : slide.image.alt}
                fill
                priority={idx === 0}
                loading="eager"
                quality={90}
                sizes="100vw"
                className="object-cover"
              />
            </Link>
          );
        })}
      </motion.div>
    </section>
  );
}
