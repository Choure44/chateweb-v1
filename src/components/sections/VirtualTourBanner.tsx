"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { HOME_VIRTUAL_TOUR_BANNER } from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

interface VirtualTourBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
}

export function VirtualTourBanner({
  eyebrow = HOME_VIRTUAL_TOUR_BANNER.eyebrow,
  title = HOME_VIRTUAL_TOUR_BANNER.title,
  description = HOME_VIRTUAL_TOUR_BANNER.description,
  ctaLabel = HOME_VIRTUAL_TOUR_BANNER.ctaLabel,
}: VirtualTourBannerProps) {
  return (
    <section
      aria-labelledby="virtual-tour-banner-heading"
      className="relative overflow-hidden bg-[#161514] text-white"
    >
      {/* Clean text-free campus exterior background with high-contrast dark scrim */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={HOME_VIRTUAL_TOUR_BANNER.image.src}
          alt={HOME_VIRTUAL_TOUR_BANNER.image.alt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20 sm:opacity-32"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#161514]/92 via-[#161514]/86 to-[#161514]/95"
          aria-hidden="true"
        />
      </div>

      {/* Unified centered layout with a single focal Play CTA */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-22">
        <Reveal>
          <span className="text-sm font-semibold text-[#FCEBED]">
            {eyebrow}
          </span>
          <h2
            id="virtual-tour-banner-heading"
            className="mt-3 font-heading text-2xl font-semibold uppercase leading-[1.2] tracking-[0.01em] text-white sm:text-[1.85rem] lg:text-[2.25rem]"
          >
            {title}
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-[1.78] text-white/80 sm:text-base">
            {description}
          </p>
          <div className="mt-7 flex justify-center">
            <CTAButton
              href={HOME_VIRTUAL_TOUR_BANNER.ctaHref}
              size="md"
              className="w-full sm:w-auto"
              leadingIcon={
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              }
            >
              {ctaLabel}
            </CTAButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
