"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LEARNERS_ACHIEVEMENT_SECTION } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

function AchievementPrism3D({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const prismLit = `${uid}-prism-lit`;
  const prismMid = `${uid}-prism-mid`;
  const prismDark = `${uid}-prism-dark`;
  const prismInner = `${uid}-prism-inner`;
  const pedestalTop = `${uid}-ped-top`;
  const pedestalLeft = `${uid}-ped-left`;
  const pedestalRight = `${uid}-ped-right`;
  const baseLeft = `${uid}-base-left`;
  const baseRight = `${uid}-base-right`;
  const floorShadow = `${uid}-floor-shadow`;

  return (
    <div
      className="relative mx-auto flex h-32 w-36 items-center justify-center sm:h-36 sm:w-40"
      aria-hidden="true"
    >
      {/* Subtle breathing contact shadow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 0.88, 1], opacity: [0.22, 0.14, 0.22] }
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-12 h-5 w-24 rounded-full bg-[#8E0012] blur-md"
      />

      <svg
        viewBox="0 0 240 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={prismLit} x1="88" y1="18" x2="128" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0485A" />
            <stop offset="100%" stopColor="#C90D24" />
          </linearGradient>
          <linearGradient id={prismMid} x1="120" y1="16" x2="162" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B90016" />
            <stop offset="100%" stopColor="#8E0012" />
          </linearGradient>
          <linearGradient id={prismDark} x1="94" y1="68" x2="148" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8E0012" />
            <stop offset="100%" stopColor="#5C000B" />
          </linearGradient>
          <linearGradient id={prismInner} x1="100" y1="30" x2="140" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FCEBED" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id={pedestalTop} x1="56" y1="120" x2="184" y2="164" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F4EFE7" />
          </linearGradient>
          <linearGradient id={pedestalLeft} x1="56" y1="142" x2="120" y2="182" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFE9DF" />
            <stop offset="100%" stopColor="#E1D8C9" />
          </linearGradient>
          <linearGradient id={pedestalRight} x1="120" y1="142" x2="184" y2="182" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDD4C6" />
            <stop offset="100%" stopColor="#C9BFAE" />
          </linearGradient>

          <linearGradient id={baseLeft} x1="36" y1="162" x2="120" y2="202" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8E1D6" />
            <stop offset="100%" stopColor="#D6CCBC" />
          </linearGradient>
          <linearGradient id={baseRight} x1="120" y1="162" x2="204" y2="202" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CFC5B4" />
            <stop offset="100%" stopColor="#B8AC9A" />
          </linearGradient>

          <radialGradient id={floorShadow} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(120 182) rotate(90) scale(22 86)">
            <stop offset="0%" stopColor="#1C1B19" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1C1B19" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground ambient occlusion */}
        <ellipse cx="120" cy="182" rx="86" ry="22" fill={`url(#${floorShadow})`} />

        {/* Outer lower 3D plinth tier */}
        <g>
          <polygon points="120,130 202,162 120,192 38,162" fill="#FAF8F5" stroke="#E6E0D6" strokeWidth="1" />
          <polygon points="38,162 120,192 120,204 38,174" fill={`url(#${baseLeft})`} />
          <polygon points="202,162 120,192 120,204 202,174" fill={`url(#${baseRight})`} />
        </g>

        {/* Inner upper 3D pedestal tier */}
        <g>
          <polygon points="120,114 182,138 120,162 58,138" fill={`url(#${pedestalTop})`} stroke="#E6E0D6" strokeWidth="1" />
          <polygon points="58,138 120,162 120,180 58,156" fill={`url(#${pedestalLeft})`} />
          <polygon points="182,138 120,162 120,180 182,156" fill={`url(#${pedestalRight})`} />
          {/* Crimson trim edge */}
          <polyline
            points="58,138 120,162 182,138"
            stroke="#B90016"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse cx="120" cy="138" rx="28" ry="10.5" fill="#B90016" fillOpacity="0.1" />
        </g>

        {/* Floating faceted 3D crimson achievement prism */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Upper left lit facet */}
          <polygon points="120,14 78,64 120,82" fill={`url(#${prismLit})`} />
          {/* Upper right mid facet */}
          <polygon points="120,14 162,64 120,82" fill={`url(#${prismMid})`} />
          {/* Lower left shadow facet */}
          <polygon points="78,64 120,116 120,82" fill="#9E0013" />
          {/* Lower right deep facet */}
          <polygon points="162,64 120,116 120,82" fill={`url(#${prismDark})`} />

          {/* Inner specular facet bevel */}
          <polygon points="120,26 98,61 120,72" fill={`url(#${prismInner})`} />
          <polyline
            points="78,64 120,82 162,64"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line
            x1="120"
            y1="14"
            x2="120"
            y2="116"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="1"
          />

          {/* Minimal orbiting accent rings / sparkles */}
          <circle cx="62" cy="48" r="3" fill="#B90016" fillOpacity="0.35" />
          <circle cx="178" cy="44" r="2.2" fill="#8E0012" fillOpacity="0.4" />
          <circle cx="169" cy="96" r="1.8" fill="#B90016" fillOpacity="0.3" />
        </motion.g>
      </svg>
    </div>
  );
}

export function LearnersAchievementCarousel() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="learners-achievement"
      aria-labelledby="learners-achievement-heading"
      className="bg-white py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2
              id="learners-achievement-heading"
              className="font-heading text-2xl font-semibold uppercase tracking-[0.015em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
            >
              {LEARNERS_ACHIEVEMENT_SECTION.title}
            </h2>
            <span
              aria-hidden="true"
              className="mx-auto mt-3 block h-[2px] w-11 rounded-full bg-[#B90016]"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#E6E0D6] bg-[#FAF8F5] px-6 py-9 text-center shadow-xs sm:px-10 sm:py-10">
            <AchievementPrism3D
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />

            <p className="mt-4 font-heading text-xl font-semibold tracking-[-0.015em] text-[#1C1B19] sm:text-2xl">
              {LEARNERS_ACHIEVEMENT_SECTION.statusText}
            </p>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#5C5852]">
              {LEARNERS_ACHIEVEMENT_SECTION.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
