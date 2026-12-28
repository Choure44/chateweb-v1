"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import { CTAButton } from "@/components/ui/CTAButton";

const EASE = [0.22, 1, 0.36, 1] as const;

interface PageHeroProps {
  breadcrumb: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  subtitle?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  image: MediaAsset;
  imagePosition?: string;
  theme?: "light" | "dark";
}

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  titleAccent,
  subtitle,
  description,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  image,
  imagePosition = "object-center",
  theme = "dark",
}: PageHeroProps) {
  const isLight = theme === "light";

  return (
    <section
      aria-label={title}
      className={`relative overflow-hidden border-b ${
        isLight
          ? "border-[#E6E8EC] bg-[#F5F7FA] text-[#15171D]"
          : "border-[#181A20] bg-[#181A20] text-white"
      }`}
    >
      {/* Background photography with subtle settle */}
      <motion.div
        initial={{ scale: 1.03 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className={`object-cover ${imagePosition}`}
        />
        {isLight ? (
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#F7F8FA] via-[#F7F8FA]/92 via-44% to-[#F7F8FA]/20 lg:to-transparent"
            aria-hidden="true"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#15171D]/92 via-[#15171D]/74 via-48% to-[#15171D]/28"
            aria-hidden="true"
          />
        )}
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <nav
            aria-label="Breadcrumb"
            className={`mb-4 inline-flex items-center gap-1.5 text-xs font-medium ${
              isLight ? "text-[#525866]" : "text-white/75"
            }`}
          >
            <Link
              href="/"
              className={`transition-colors ${
                isLight ? "hover:text-[#B90016]" : "hover:text-white"
              }`}
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span
              className={
                isLight
                  ? "font-semibold text-[#15171D]"
                  : "font-semibold text-white"
              }
            >
              {breadcrumb}
            </span>
          </nav>

          {eyebrow && (
            <motion.div
              initial={{ opacity: 0.9, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-3 flex items-center gap-2.5"
            >
              <span
                className={`h-0.5 w-7 rounded-full ${
                  isLight ? "bg-[#B90016]" : "bg-[#FCEBED]"
                }`}
                aria-hidden="true"
              />
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  isLight ? "text-[#B90016]" : "text-[#FCEBED]"
                }`}
              >
                {eyebrow}
              </span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE }}
            className={`font-heading text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-4xl lg:text-[2.85rem] ${
              isLight ? "text-[#15171D]" : "text-white"
            }`}
          >
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className={isLight ? "text-[#B90016]" : "text-[#FCEBED]"}>
                  {titleAccent}
                </span>
              </>
            )}
          </motion.h1>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.1, ease: EASE }}
              className={`mt-3 font-heading text-xl font-bold leading-snug whitespace-pre-line sm:text-2xl ${
                isLight ? "text-[#15171D]" : "text-white/95"
              }`}
            >
              {subtitle}
            </motion.p>
          )}

          {description && (
            <motion.p
              initial={{ opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE }}
              className={`mt-3.5 max-w-lg text-sm leading-relaxed sm:text-[15.5px] ${
                isLight ? "text-[#3F4552]" : "text-white/85"
              }`}
            >
              {description}
            </motion.p>
          )}

          {(ctaLabel || secondaryCtaLabel) && (
            <motion.div
              initial={{ opacity: 0.9, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EASE }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              {ctaLabel && ctaHref && (
                <CTAButton href={ctaHref} size="md">
                  {ctaLabel}
                </CTAButton>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <CTAButton
                  href={secondaryCtaHref}
                  variant={isLight ? "secondary" : "white"}
                  size="md"
                >
                  {secondaryCtaLabel}
                </CTAButton>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
