import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Home as HomeIcon,
  Quote,
  Users,
} from "lucide-react";
import {
  HOME_CAMPUS_LIFE_PREVIEW,
  HOME_QUICK_INFO,
  HOME_RESULTS_PREVIEW,
} from "@/data/home";
import { Hero } from "@/components/sections/Hero";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { VirtualTourBanner } from "@/components/sections/VirtualTourBanner";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CampusCard } from "@/components/ui/CampusCard";
import { CTAButton } from "@/components/ui/CTAButton";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/ui/Reveal";

const QUICK_INFO_ICONS = {
  "graduation-cap": GraduationCap,
  users: Users,
  home: HomeIcon,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Full-width Hero */}
      <Hero />

      {/* 2. Quick Information Strip (Learning · Classes 5 to 12 · Residential) */}
      <section
        aria-label="Key school information"
        className="relative z-20 -mt-2 bg-white pb-6 lg:-mt-10"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid divide-y divide-[#E6E8EC] rounded-2xl border border-[#E6E8EC] bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
              {HOME_QUICK_INFO.map((item) => {
                const Icon = QUICK_INFO_ICONS[item.icon];
                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-[#FDF4F5]/40 sm:py-6"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FCEBED] text-[#B90016] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-heading text-[15.5px] font-extrabold text-[#15171D]">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-xs leading-snug text-[#525866] sm:text-[13px]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Campus Life Section (Hostel, Sports & Yoga, Mentoring) */}
      <section
        aria-labelledby="home-campus-life-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Narrative Column */}
            <Reveal className="lg:col-span-4 lg:pt-2">
              <span className="text-sm font-semibold text-[#B90016]">
                {HOME_CAMPUS_LIFE_PREVIEW.eyebrow}
              </span>
              <h2
                id="home-campus-life-heading"
                className="mt-2 font-heading text-2xl font-extrabold leading-[1.18] whitespace-pre-line text-[#15171D] sm:text-3xl lg:text-[2.1rem]"
              >
                {HOME_CAMPUS_LIFE_PREVIEW.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#525866] sm:text-[15px]">
                {HOME_CAMPUS_LIFE_PREVIEW.description}
              </p>
              <div className="mt-6">
                <CTAButton href={HOME_CAMPUS_LIFE_PREVIEW.cta.href}>
                  {HOME_CAMPUS_LIFE_PREVIEW.cta.label}
                </CTAButton>
              </div>
            </Reveal>

            {/* Right 3-Card Staggered Grid */}
            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
              {HOME_CAMPUS_LIFE_PREVIEW.cards.map((card, index) => (
                <Reveal key={card.title} delay={index * 0.08} className="h-full">
                  <CampusCard
                    variant="home"
                    indexLabel={card.indexLabel}
                    title={card.title}
                    description={card.description}
                    href={card.href}
                    image={card.image}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark Virtual Campus Tour Banner */}
      <VirtualTourBanner />

      {/* 5. Results & Student Stories Preview Section */}
      <section
        aria-labelledby="home-results-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-7 lg:grid-cols-12">
            {/* Left Real Chate Students Photograph */}
            <Reveal className="lg:col-span-4">
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] shadow-xs">
                <Image
                  src={HOME_RESULTS_PREVIEW.image.src}
                  alt={HOME_RESULTS_PREVIEW.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </Reveal>

            {/* Center Copy & CTA */}
            <Reveal delay={0.08} className="lg:col-span-4">
              <span className="text-sm font-semibold text-[#B90016]">
                {HOME_RESULTS_PREVIEW.eyebrow}
              </span>
              <h2
                id="home-results-heading"
                className="mt-2 font-heading text-2xl font-extrabold leading-tight text-[#15171D] sm:text-[1.75rem]"
              >
                {HOME_RESULTS_PREVIEW.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                {HOME_RESULTS_PREVIEW.description}
              </p>
              <div className="mt-5">
                <CTAButton href={HOME_RESULTS_PREVIEW.cta.href}>
                  {HOME_RESULTS_PREVIEW.cta.label}
                </CTAButton>
              </div>
            </Reveal>

            {/* Right Soft Pink Quote Callout Card */}
            <Reveal delay={0.16} className="lg:col-span-4">
              <MotionCard>
                <Link
                  href={HOME_RESULTS_PREVIEW.quoteCard.href}
                  className="group block rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5] p-6 transition-colors hover:border-[#B90016]/40 hover:bg-[#FCEBED]/80 sm:p-7"
                >
                  <Quote
                    className="h-7 w-7 text-[#B90016]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-heading text-lg font-extrabold leading-snug text-[#15171D] sm:text-xl">
                    &ldquo;{HOME_RESULTS_PREVIEW.quoteCard.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#F2CFD4] pt-3.5 text-xs font-semibold text-[#525866]">
                    <span>{HOME_RESULTS_PREVIEW.quoteCard.caption}</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#B90016] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </MotionCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Four-Step Admission Process */}
      <AdmissionSteps variant="home" />

      {/* 7. Red Campus Visit & Contact Banner */}
      <ContactBanner variant="full" />
    </>
  );
}
