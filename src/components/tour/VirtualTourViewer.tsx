"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { VIRTUAL_TOUR_STOPS } from "@/data/virtual-tour";
import { CTAButton } from "@/components/ui/CTAButton";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

export function VirtualTourViewer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeStop = VIRTUAL_TOUR_STOPS[activeIndex];
  const totalStops = VIRTUAL_TOUR_STOPS.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalStops) % totalStops);
    setIsZoomed(false);
  }, [totalStops]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalStops);
    setIsZoomed(false);
  }, [totalStops]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  return (
    <div className="bg-[#161514] text-white">
      {/* Top immersive toolbar with clean mobile stacking */}
      <div className="border-b border-white/10 bg-[#121110]">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-5">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Home
            </Link>
            <div className="min-w-0 text-right sm:text-left">
              <span className="hidden text-xs font-semibold text-[#FCEBED] sm:block">
                Interactive Campus Preview
              </span>
              <h1 className="truncate font-heading text-lg font-semibold uppercase tracking-[0.02em] text-white sm:text-2xl">
                Virtual Campus Tour
              </h1>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-white/80">
              Stop {activeStop.stopNumber} of 0{totalStops}
            </span>
            <CTAButton href="/contact#book-visit" size="sm">
              Book a Visit
            </CTAButton>
          </div>
        </div>
      </div>

      {/* Main Split Immersive Viewer + Location Selector */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Viewer Stage */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#121110]">
              {/* Viewport Canvas with Smooth Crossfade */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121110]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStop.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    {activeStop.image ? (
                      <Image
                        src={activeStop.image.src}
                        alt={activeStop.image.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 820px"
                        className={`transition-transform duration-500 ${
                          activeStop.fitMode === "contain"
                            ? "object-contain"
                            : "object-cover"
                        } ${isZoomed ? "scale-110" : "scale-100"}`}
                      />
                    ) : (
                      <MediaPlaceholder
                        title={activeStop.name}
                        caption={
                          activeStop.placeholderCaption ??
                          "360° panoramic tour capture awaiting upload"
                        }
                        aspectClassName="h-full w-full"
                        dark
                        icon={<Compass className="h-5 w-5" aria-hidden="true" />}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Subtle bottom gradient for HUD readability */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111318]/92 via-[#111318]/45 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Viewer Status Pill (hidden on small screens to avoid crowding image) */}
                <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
                  <span className="hidden items-center gap-2 rounded-full border border-white/15 bg-[#1C1B19]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs sm:inline-flex">
                    <Compass
                      className="h-3.5 w-3.5 text-[#FCEBED]"
                      aria-hidden="true"
                    />
                    {activeStop.panoramaStatus}
                  </span>

                  {activeStop.image && (
                    <button
                      type="button"
                      onClick={() => setIsZoomed((prev) => !prev)}
                      aria-label={
                        isZoomed ? "Reset view zoom" : "Zoom in on view"
                      }
                      className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#1C1B19]/80 text-white transition-colors hover:bg-[#B90016]"
                    >
                      {isZoomed ? (
                        <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>

                {/* Prev / Next Controls */}
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 sm:inset-x-4 sm:bottom-4 sm:gap-4">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#FCEBED]">
                      {activeStop.stopNumber} · {activeStop.category}
                    </span>
                    <h2 className="truncate font-heading text-base font-semibold text-white sm:text-2xl">
                      {activeStop.name}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous campus location"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#1C1B19]/85 text-white transition-colors hover:border-[#B90016] hover:bg-[#B90016] sm:h-10 sm:w-10"
                    >
                      <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next campus location"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#1C1B19]/85 text-white transition-colors hover:border-[#B90016] hover:bg-[#B90016] sm:h-10 sm:w-10"
                    >
                      <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Stop Description & Tour Integration Notice */}
              <div className="border-t border-white/10 p-5 sm:p-6">
                <p className="text-sm leading-relaxed text-white/80 sm:text-[15px]">
                  {activeStop.summary}
                </p>

                <ul className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {activeStop.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs leading-snug text-white/85"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-white/65">
                  <strong className="font-semibold text-white/90">
                    Interactive 360° Tour Viewer Ready:
                  </strong>{" "}
                  Explore real Chate campus spaces stop by stop above. This
                  viewer stage is also prepared to embed a full 360° panoramic
                  walkthrough (Matterport, Kuula, or Google Street View) when
                  supplied.
                </div>
              </div>
            </div>
          </div>

          {/* Right Campus Location Selector */}
          <aside
            aria-label="Campus location selector"
            className="flex flex-col rounded-xl border border-white/12 bg-[#121110] p-4 sm:p-5 lg:col-span-4"
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#B90016]" aria-hidden="true" />
                <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
                  Campus Locations
                </h2>
              </div>
              <span className="text-xs text-white/55">{totalStops} Stops</span>
            </div>

            <div
              className="flex-1 space-y-2"
              role="tablist"
              aria-label="Select campus tour stop"
            >
              {VIRTUAL_TOUR_STOPS.map((stop, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`relative flex w-full items-center gap-3 overflow-hidden rounded-xl border p-2.5 text-left font-heading transition-colors ${
                      isSelected
                        ? "border-[#B90016] text-white"
                        : "border-white/8 bg-white/[0.02] text-white/80 hover:border-white/20 hover:bg-white/[0.06]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="tour-active-stop"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#B90016]/20"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-semibold ${
                        isSelected
                          ? "bg-[#B90016] text-white"
                          : "bg-white/10 text-white/75"
                      }`}
                    >
                      {stop.stopNumber}
                    </span>
                    <div className="relative z-10 min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {stop.name}
                      </span>
                      <span className="block truncate text-xs text-white/65">
                        {stop.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs leading-relaxed text-white/65">
                Want to walk the classrooms, dining hall, and hostels in person
                with our admissions team?
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <CTAButton href="/contact#book-visit" className="w-full">
                  Schedule Campus Visit
                </CTAButton>
                <Link
                  href="/campus-life#gallery"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/85 transition-colors hover:border-white/35 hover:text-white"
                >
                  Browse Full Campus Gallery
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
