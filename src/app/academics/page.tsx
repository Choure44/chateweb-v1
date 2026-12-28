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
import { ContactBanner } from "@/components/sections/ContactBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "Structured learning pathways for Classes 5–7, Classes 8–10, and Classes 11–12 Junior College Science at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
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
      {/* Academic Hero with Classroom Photography */}
      <PageHero
        breadcrumb={ACADEMICS_HERO.breadcrumb}
        eyebrow={ACADEMICS_HERO.eyebrow}
        title={ACADEMICS_HERO.titleLead}
        titleAccent={ACADEMICS_HERO.titleAccent}
        description={ACADEMICS_HERO.description}
        ctaLabel={ACADEMICS_HERO.ctaLabel}
        ctaHref={ACADEMICS_HERO.ctaHref}
        secondaryCtaLabel="Enquire for Admission"
        secondaryCtaHref="/admissions#enquiry"
        image={ACADEMICS_HERO.image}
        imagePosition="object-[68%_center]"
        theme="light"
      />

      {/* Learning Pathways (Classes 5–7, 8–10, 11–12) */}
      <section
        id="pathways"
        aria-labelledby="pathways-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                showRule
                eyebrow="Our Academic Programs"
                title="Our Learning Pathways"
                description="A well-structured residential academic progression from middle school fundamentals through Junior College Science."
              />
              <CTAButton
                href="/admissions#enquiry"
                variant="outline-red"
                size="md"
              >
                Ask About Curriculum
              </CTAButton>
            </div>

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
          </Reveal>
        </div>
      </section>

      {/* Learning Approach & Academic Support */}
      <section
        id="approach"
        aria-labelledby="approach-heading"
        className="border-y border-[#E6E8EC] bg-[#F7F7F8] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SectionHeading
                  showRule
                  eyebrow={LEARNING_APPROACH.eyebrow}
                  title={LEARNING_APPROACH.title}
                  description={LEARNING_APPROACH.description}
                />

                <ul className="mt-6 space-y-3">
                  {LEARNING_APPROACH.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[#15171D] sm:text-[15px]"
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
                <div className="overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white p-2 shadow-xs">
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

            {/* Academic Support Pillars */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_APPROACH.supportPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E6E8EC] bg-white p-5 shadow-xs"
                >
                  <h3 className="font-heading text-base font-bold text-[#15171D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525866] sm:text-[13.5px]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Academic Highlights Strip (matching uploaded high-res reference) */}
      <section
        id="highlights"
        aria-labelledby="highlights-heading"
        className="bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5]">
              <div className="grid items-stretch lg:grid-cols-12">
                <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-4">
                  <span className="h-0.5 w-7 rounded-full bg-[#B90016]" aria-hidden="true" />
                  <h2
                    id="highlights-heading"
                    className="mt-3 font-heading text-2xl font-extrabold text-[#15171D]"
                  >
                    {ACADEMIC_HIGHLIGHTS.eyebrow}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {ACADEMIC_HIGHLIGHTS.description}
                  </p>
                  <div className="mt-5">
                    <CTAButton href={ACADEMIC_HIGHLIGHTS.ctaHref} size="sm">
                      {ACADEMIC_HIGHLIGHTS.ctaLabel}
                    </CTAButton>
                  </div>
                </div>

                <div className="grid grid-cols-2 divide-x divide-y divide-[#F2CFD4]/80 border-y border-[#F2CFD4]/80 sm:grid-cols-4 sm:divide-y-0 lg:col-span-5 lg:border-x lg:border-y-0">
                  {ACADEMIC_HIGHLIGHTS.items.map((item) => {
                    const Icon = HIGHLIGHT_ICONS[item.icon];
                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center justify-center px-4 py-6 text-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B90016] shadow-xs">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 font-heading text-xs font-bold leading-snug text-[#15171D] sm:text-[13px]">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="relative min-h-[200px] lg:col-span-3">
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

      {/* Academic Enquiry CTA */}
      <ContactBanner
        variant="compact"
        title="Let's build a brighter future together."
        description="Speak with our academic counsellors to explore CBSE / State Board availability, residential routines, and Class 5–12 pathways."
        ctaLabel="Enquire Now"
        ctaHref="/admissions#enquiry"
      />
    </>
  );
}
