"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HOME_HERO_DATA } from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden bg-gradient-to-r from-[#EEF5FC] via-[#E5F0FA] to-[#DCEAFB]"
    >
      <div className="mx-auto grid max-w-7xl items-center lg:min-h-[540px] lg:grid-cols-12 xl:min-h-[580px]">
        {/* Left-aligned headline & CTAs with subtle staggered entrance */}
        <div className="relative z-20 px-4 pt-10 pb-6 sm:px-6 md:pt-14 lg:col-span-5 lg:px-8 lg:py-20 lg:pb-24">
          <motion.h1
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#15171D] sm:text-5xl lg:text-[3.25rem]"
          >
            {HOME_HERO_DATA.headlineLead}{" "}
            <span className="relative inline-block text-[#B90016]">
              {HOME_HERO_DATA.headlineAccent}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: EASE }}
                className="absolute inset-x-0 -bottom-1 h-[3px] origin-left rounded-full bg-[#B90016]/30"
                aria-hidden="true"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
            className="mt-5 max-w-md text-base leading-relaxed text-[#2F3542] sm:text-[17px]"
          >
            {HOME_HERO_DATA.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0.9, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <CTAButton href={HOME_HERO_DATA.primaryCta.href} size="lg">
              {HOME_HERO_DATA.primaryCta.label}
            </CTAButton>
            <CTAButton
              href={HOME_HERO_DATA.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {HOME_HERO_DATA.secondaryCta.label}
            </CTAButton>
          </motion.div>
        </div>

        {/* Single responsive Hero Image with calm optical scale-settle */}
        <div className="relative z-10 px-4 pb-8 sm:px-6 lg:static lg:col-span-7 lg:p-0">
          <motion.div
            initial={{ opacity: 0.94, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#D4E2F2] shadow-xs lg:absolute lg:inset-y-0 lg:right-0 lg:left-[43%] lg:aspect-auto lg:h-full lg:w-auto lg:rounded-none lg:border-0 lg:shadow-none"
          >
            <Image
              src={HOME_HERO_DATA.image.src}
              alt={HOME_HERO_DATA.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[50%_18%]"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#E6F0FA] via-[#E6F0FA]/65 to-transparent lg:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-white/70 to-transparent lg:block"
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
