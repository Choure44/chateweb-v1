"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
      className="relative overflow-hidden bg-[#181A20] text-white"
    >
      {/* Real Chate Aerial Campus photography background */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={HOME_VIRTUAL_TOUR_BANNER.image.src}
          alt={HOME_VIRTUAL_TOUR_BANNER.image.alt}
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-48"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#15171D]/95 via-[#15171D]/82 via-50% to-[#15171D]/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-sm font-semibold text-[#FCEBED]">
                {eyebrow}
              </span>
              <h2
                id="virtual-tour-banner-heading"
                className="mt-2 font-heading text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-[2.15rem]"
              >
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15.5px]">
                {description}
              </p>
              <div className="mt-6">
                <CTAButton href={HOME_VIRTUAL_TOUR_BANNER.ctaHref} size="lg">
                  {ctaLabel}
                </CTAButton>
              </div>
            </div>

            {/* Interactive Play Trigger with restrained breathing pulse halo */}
            <Link
              href={HOME_VIRTUAL_TOUR_BANNER.ctaHref}
              aria-label="Open Virtual 3D Campus Tour"
              className="group flex flex-col items-center self-center rounded-2xl p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mr-8 lg:mr-16"
            >
              <span className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-white/60"
                />
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/85 bg-white/15 transition-transform duration-200 group-hover:scale-105 group-hover:bg-white/25 sm:h-24 sm:w-24">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#15171D] shadow-md sm:h-16 sm:w-16">
                    <Play
                      className="ml-1 h-6 w-6 fill-current text-[#B90016] sm:h-7 sm:w-7"
                      aria-hidden="true"
                    />
                  </span>
                </span>
              </span>
              <span className="mt-3 font-heading text-sm font-bold tracking-wide text-white sm:text-base">
                {HOME_VIRTUAL_TOUR_BANNER.badgeLabel}
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
