"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CHATE_PHILOSOPHY } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

type AudienceKey = "parents" | "students";

export function EditorialPhilosophy() {
  const [audience, setAudience] = useState<AudienceKey>("parents");
  const activeCopy = CHATE_PHILOSOPHY.audiences[audience];

  return (
    <section
      aria-labelledby="chate-philosophy-heading"
      className="border-b border-[#E6E0D6] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Manifesto & Verified Heritage Strip */}
          <Reveal className="lg:col-span-6">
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
              className="font-heading text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#B90016] sm:text-3xl lg:text-[2.35rem]"
            >
              {CHATE_PHILOSOPHY.title}
            </h2>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.85] text-[#5C5852] sm:text-base">
              {CHATE_PHILOSOPHY.intro}
            </p>

            {/* Verified Institutional Heritage Facts */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E6E0D6] pt-8 sm:grid-cols-3">
              {CHATE_PHILOSOPHY.heritageFacts.map((fact) => (
                <div key={fact.figure}>
                  <dt className="font-heading text-2xl font-semibold text-[#B90016] sm:text-3xl">
                    {fact.figure}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">
                    {fact.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Right Dual-Audience Perspective Switcher (For Parents vs For Students) */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs sm:p-8">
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

              <AnimatePresence mode="wait">
                <motion.div
                  key={audience}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="pt-6"
                >
                  <h3 className="font-heading text-xl font-semibold text-[#1C1B19] sm:text-2xl">
                    {activeCopy.headline}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.82] text-[#5C5852] sm:text-base">
                    {activeCopy.summary}
                  </p>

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
