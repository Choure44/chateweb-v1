"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  CAMPUS_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";

interface CampusGalleryProps {
  items?: GalleryItem[];
  showFilters?: boolean;
  columnsClassName?: string;
}

export function CampusGallery({
  items = CAMPUS_GALLERY_ITEMS,
  showFilters = true,
  columnsClassName = "sm:grid-cols-2 lg:grid-cols-3",
}: CampusGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {/* Animated Category Filter Pills */}
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter campus photographs by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? "text-white"
                    : "border border-[#E6E8EC] bg-white text-[#3F4552] hover:border-[#F2CFD4] hover:text-[#B90016]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B90016]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Animated Photo Grid */}
      <motion.div layout className={`grid gap-5 ${columnsClassName}`}>
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white shadow-xs transition-colors hover:border-[#F2CFD4] hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View full image: ${item.title}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016]"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden ${
                    item.fitMode === "contain" ? "bg-[#F7F7F8]" : "bg-[#F7F7F8]"
                  }`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
                    className={`transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      item.fitMode === "contain"
                        ? "object-contain"
                        : "object-cover"
                    }`}
                  />

                  <span
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#15171D]/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#B90016]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-[#15171D]">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#525866]">
                    {item.caption}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Animated Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#15171D]/88 p-4 backdrop-blur-xs sm:p-6"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#181A20] text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FCEBED]">
                    {activeItem.category} · {lightboxIndex + 1} /{" "}
                    {filteredItems.length}
                  </span>
                  <h3 className="font-heading text-base font-bold text-white sm:text-lg">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close photograph viewer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-[#B90016]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#111318]">
                <Image
                  src={activeItem.image.src}
                  alt={activeItem.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#15171D]/80 text-white transition-colors hover:bg-[#B90016]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#15171D]/80 text-white transition-colors hover:bg-[#B90016]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-white/10 px-4 py-3.5 sm:px-6">
                <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
