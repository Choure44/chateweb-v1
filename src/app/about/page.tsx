import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import {
  ABOUT_HERO,
  DUAL_COMMITMENTS,
  HERITAGE_MILESTONES,
  LEADERSHIP_ETHOS,
} from "@/data/about";
import { PageHero } from "@/components/sections/PageHero";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTAButton } from "@/components/ui/CTAButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "Four decades of educational heritage in Chhatrapati Sambhajinagar — discover the founding story, Shri Bhaskaracharya Pratisthan trust, leadership ethos, and parent-student commitments of Chate Residential School & Jr. College.",
};

export default function AboutPage() {
  return (
    <>
      {/* Editorial Heritage Hero */}
      <PageHero
        breadcrumb={ABOUT_HERO.breadcrumb}
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        titleAccent={ABOUT_HERO.titleAccent}
        description={ABOUT_HERO.description}
        ctaLabel={ABOUT_HERO.ctaLabel}
        ctaHref={ABOUT_HERO.ctaHref}
        secondaryCtaLabel={ABOUT_HERO.secondaryCtaLabel}
        secondaryCtaHref={ABOUT_HERO.secondaryCtaHref}
        image={ABOUT_HERO.image}
        imagePosition="object-[center_22%]"
        theme="dark"
      />

      {/* Four-Decade Heritage Timeline */}
      <section
        id="heritage"
        aria-labelledby="heritage-heading"
        className="border-b border-[#E6E0D6] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                showRule
                eyebrow="Four Decades of Consistency"
                title="Built steadily in Chhatrapati Sambhajinagar."
                description="Our residential campus grew out of forty years of hands-on classroom teaching, original study literature, and long-term institutional trust."
              />
              <CTAButton
                href="/admissions#enquiry"
                variant="outline-red"
                size="md"
                className="w-full sm:w-auto"
              >
                Speak With Admissions
              </CTAButton>
            </div>
          </Reveal>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_MILESTONES.map((milestone, index) => (
              <Reveal key={milestone.year} delay={index * 0.07} className="h-full">
                <MotionCard className="h-full">
                  <li className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs transition-colors hover:border-[#B90016]/35">
                    <div>
                      <span className="font-heading text-3xl font-semibold text-[#B90016] tabular-nums">
                        {milestone.year}
                      </span>
                      <h3 className="mt-3 font-heading text-lg font-semibold text-[#1C1B19]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">
                        {milestone.detail}
                      </p>
                    </div>
                    <div
                      className="mt-5 h-0.5 w-10 rounded-full bg-[#E6E0D6]"
                      aria-hidden="true"
                    />
                  </li>
                </MotionCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership & Daily Mentorship */}
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-0.5 w-7 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#B90016]">
                  {LEADERSHIP_ETHOS.eyebrow}
                </span>
              </div>

              <h2
                id="leadership-heading"
                className="mt-3 font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                {LEADERSHIP_ETHOS.title}
              </h2>

              <div className="mt-5 space-y-4 text-[15px] leading-[1.82] text-[#5C5852] sm:text-base">
                {LEADERSHIP_ETHOS.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-3 border-t border-[#E6E0D6] pt-6">
                {LEADERSHIP_ETHOS.principles.map((principle) => (
                  <li
                    key={principle}
                    className="flex items-start gap-3 text-sm font-medium text-[#1C1B19]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B90016]"
                      aria-hidden="true"
                    />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-2.5 shadow-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <Image
                    src={LEADERSHIP_ETHOS.image.src}
                    alt={LEADERSHIP_ETHOS.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="object-cover"
                  />
                </div>
                <p className="px-2 pt-3 pb-1 text-xs leading-relaxed text-[#5C5852]">
                  Regular desk-side mentoring keeps academic readiness, personal
                  comfort, and parent communication closely aligned.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dual Commitments: Parents & Students */}
      <section
        id="commitments"
        aria-labelledby="commitments-heading"
        className="border-t border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow={DUAL_COMMITMENTS.eyebrow}
              title={DUAL_COMMITMENTS.title}
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Parents Column */}
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEBED] text-[#B90016]">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#B90016]">
                    {DUAL_COMMITMENTS.parentPromise.label}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-semibold text-[#1C1B19]">
                  {DUAL_COMMITMENTS.parentPromise.headline}
                </h3>

                <ul className="mt-5 space-y-3 border-t border-[#E6E0D6] pt-5 text-sm leading-relaxed text-[#1C1B19]">
                  {DUAL_COMMITMENTS.parentPromise.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B90016]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Students Column */}
            <Reveal delay={0.08} className="h-full">
              <div className="flex h-full flex-col rounded-xl border border-[#E6E0D6] bg-[#161514] p-6 text-white shadow-xs sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#FCEBED]">
                    {DUAL_COMMITMENTS.studentExperience.label}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-2xl font-semibold text-white">
                  {DUAL_COMMITMENTS.studentExperience.headline}
                </h3>

                <ul className="mt-5 space-y-3 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/85">
                  {DUAL_COMMITMENTS.studentExperience.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FCEBED]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Compact Visit CTA */}
      <ContactBanner
        variant="compact"
        title="Come walk the campus with your family."
        description="Meet the educators and wardens behind four decades of student mentoring in Chhatrapati Sambhajinagar."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
