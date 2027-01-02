import type { Metadata } from "next";
import Image from "next/image";
import {
  Atom,
  Award,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACADEMICS_HERO,
  ACADEMIC_HIGHLIGHTS,
  ACADEMIC_PATHWAYS,
  LEARNING_APPROACH,
} from "@/data/academics";
import { PageHero } from "@/components/sections/PageHero";
import { AcademicJourneyTabs } from "@/components/sections/AcademicJourneyTabs";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Structured academic tracks for Middle School (Classes 5–7), High School (Classes 8–10), and Junior College Science (Classes 11–12) under CBSE & Maharashtra State Board at Chate Residential School & Jr. College.",
};

const PATHWAY_ICONS = {
  "book-open": BookOpen,
  trophy: Trophy,
  atom: Atom,
} as const;

const HIGHLIGHT_ICONS = {
  award: Award,
  users: Users,
  "book-open": BookOpen,
  "trending-up": TrendingUp,
} as const;

export default function AcademicsPage() {
  return (
    <>
      {/* Editorial Academic Hero */}
      <PageHero
        breadcrumb={ACADEMICS_HERO.breadcrumb}
        eyebrow={ACADEMICS_HERO.eyebrow}
        title={ACADEMICS_HERO.titleLead}
        titleAccent={ACADEMICS_HERO.titleAccent}
        description={ACADEMICS_HERO.description}
        ctaLabel={ACADEMICS_HERO.ctaLabel}
        ctaHref={ACADEMICS_HERO.ctaHref}
        secondaryCtaLabel="Plan an Academic Consultation"
        secondaryCtaHref="/admissions#enquiry"
        image={ACADEMICS_HERO.image}
        imagePosition="object-[68%_center]"
        theme="light"
      />

      {/* Interactive Stage Explorer */}
      <AcademicJourneyTabs
        eyebrow="Interactive Stage Explorer"
        title="Compare how learning deepens from Class 5 to 12."
        description="Select a stage below to inspect conceptual focus, daily practice rhythm, and entrance exam alignment."
      />

      {/* Full Side-by-Side Academic Wings */}
      <section
        id="pathways"
        aria-labelledby="pathways-heading"
        className="border-y border-[#E6E0D6] bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                showRule
                eyebrow="Curriculum Architecture"
                title="Every academic wing at a glance."
                description="Whether your child is mastering foundational reasoning in Class 5 or targeting national science entrances in Class 12, each stage builds intentionally on the last."
              />
              <CTAButton
                href="/admissions#enquiry"
                variant="outline-red"
                size="md"
                className="w-full sm:w-auto"
              >
                Ask About Curriculum
              </CTAButton>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ACADEMIC_PATHWAYS.map((pathway, index) => {
              const Icon = PATHWAY_ICONS[pathway.icon];
              return (
                <Reveal key={pathway.id} delay={index * 0.08} className="h-full">
                  <FeatureCard
                    icon={<Icon className="h-5 w-5" aria-hidden="true" />}
                    badge={pathway.classes}
                    title={pathway.stage}
                    subtitle={pathway.tagline}
                    description={pathway.description}
                    bulletPoints={pathway.focusPoints}
                    tone="white"
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mentorship & Testing Rhythm */}
      <section
        id="approach"
        aria-labelledby="approach-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <SectionHeading
                  showRule
                  eyebrow={LEARNING_APPROACH.eyebrow}
                  title={LEARNING_APPROACH.title}
                  description={LEARNING_APPROACH.description}
                />

                <ul className="mt-6 space-y-3 border-t border-[#E6E0D6] pt-6">
                  {LEARNING_APPROACH.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[#1C1B19]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#B90016]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-2.5 shadow-xs">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl">
                    <Image
                      src={LEARNING_APPROACH.image.src}
                      alt={LEARNING_APPROACH.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 580px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Four Support Pillars */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_APPROACH.supportPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-6"
                >
                  <h3 className="font-heading text-base font-semibold text-[#1C1B19]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Boards & Entrance Readiness Strip */}
      <section
        id="highlights"
        aria-labelledby="highlights-heading"
        className="border-t border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-xl border border-[#E6E0D6] bg-white shadow-xs">
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-4">
                  <span
                    className="h-0.5 w-7 rounded-full bg-[#B90016]"
                    aria-hidden="true"
                  />
                  <span className="mt-3 text-xs font-semibold text-[#B90016]">
                    {ACADEMIC_HIGHLIGHTS.eyebrow}
                  </span>
                  <h2
                    id="highlights-heading"
                    className="mt-2 font-heading text-xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.55rem]"
                  >
                    {ACADEMIC_HIGHLIGHTS.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                    {ACADEMIC_HIGHLIGHTS.description}
                  </p>
                  <div className="mt-6">
                    <CTAButton
                      href={ACADEMIC_HIGHLIGHTS.ctaHref}
                      size="sm"
                      className="w-full sm:w-auto"
                    >
                      {ACADEMIC_HIGHLIGHTS.ctaLabel}
                    </CTAButton>
                  </div>
                </div>

                <div className="grid grid-cols-2 divide-x divide-y divide-[#E6E0D6] border-y border-[#E6E0D6] bg-[#FAF8F5] sm:grid-cols-4 sm:divide-y-0 lg:col-span-5 lg:border-x lg:border-y-0">
                  {ACADEMIC_HIGHLIGHTS.items.map((item) => {
                    const Icon = HIGHLIGHT_ICONS[item.icon];
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center justify-center px-4 py-6 text-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#B90016] shadow-xs">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 font-heading text-xs font-bold leading-snug text-[#1C1B19]">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="relative min-h-[220px] lg:col-span-3">
                  <Image
                    src={ACADEMIC_HIGHLIGHTS.image.src}
                    alt={ACADEMIC_HIGHLIGHTS.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic Consultation CTA */}
      <ContactBanner
        variant="compact"
        title="Find the right learning track for your child."
        description="Talk through CBSE and State Board availability, weekly testing rhythms, and entrance foundation plans with our coordinators."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
