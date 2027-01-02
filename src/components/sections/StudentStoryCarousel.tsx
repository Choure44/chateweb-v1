"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { STORY_CAROUSEL_ITEMS } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

interface StudentStoryCarouselProps {
  showResultsLink?: boolean;
}

export function StudentStoryCarousel({
  showResultsLink = true,
}: StudentStoryCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = STORY_CAROUSEL_ITEMS.length;
  const current = STORY_CAROUSEL_ITEMS[index];

  const handlePrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="student-stories-heading"
      className="border-y border-[#E6E0D6] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="h-0.5 w-7 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#B90016]">
                  Student Achievements &amp; Stories
                </span>
              </div>
              <h2
                id="student-stories-heading"
                className="font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                Real mentorship, honest verification, lasting habits.
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5">
              <span className="mr-1 text-xs font-semibold text-[#5C5852]">
                0{index + 1} / 0{total}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous story"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E0D6] bg-white text-[#1C1B19] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next story"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E0D6] bg-white text-[#1C1B19] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Editorial Carousel Card */}
        <div className="mt-8 overflow-hidden rounded-xl border border-[#E6E0D6] bg-white shadow-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-stretch lg:grid-cols-12"
            >
              <div className="relative min-h-[260px] bg-[#F3EFE9] sm:min-h-[340px] lg:col-span-5">
                <Image
                  src={current.image.src}
                  alt={current.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-semibold text-[#5C5852]">
                      {current.tag}
                    </span>
                    <span className="rounded-full bg-[#FBF0F1] px-3 py-0.5 text-xs font-semibold text-[#B90016]">
                      {current.statusBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-[#1C1B19] sm:text-2xl">
                    {current.headline}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.82] text-[#5C5852] sm:text-base">
                    {current.body}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-[#E6E0D6] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-semibold text-[#5C5852]">
                    {current.footerLabel}
                  </p>

                  {showResultsLink && (
                    <Link
                      href="/results"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B90016] transition-colors hover:text-[#8E0012] hover:underline underline-offset-4"
                    >
                      Visit Results &amp; Verification
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide indicator bars */}
        <div className="mt-5 flex justify-center gap-2">
          {STORY_CAROUSEL_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View story ${idx + 1}: ${item.tag}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? "w-8 bg-[#B90016]" : "w-3 bg-[#E6E0D6] hover:bg-[#5C5852]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
