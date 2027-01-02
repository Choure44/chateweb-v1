import type { Metadata } from "next";
import {
  BookOpen,
  Building2,
  CalendarDays,
  Compass,
  Dumbbell,
  HeartPulse,
} from "lucide-react";
import {
  CAMPUS_DAILY_RHYTHM,
  CAMPUS_FACILITIES,
  CAMPUS_LIFE_HERO,
} from "@/data/campus-life";
import { PageHero } from "@/components/sections/PageHero";
import { VirtualTourBanner } from "@/components/sections/VirtualTourBanner";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CampusGallery } from "@/components/gallery/CampusGallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CampusCard } from "@/components/ui/CampusCard";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Campus Life",
  description:
    "Mobile-free residential hostels, 5 AM to 11 PM structured daily routine, outdoor sports, faculty mentorship, vegetarian dining hall, and authentic campus photo gallery at Chate Residential School & Jr. College.",
};

const FACILITY_ICONS = {
  building: Building2,
  dumbbell: Dumbbell,
  compass: Compass,
  calendar: CalendarDays,
  "book-open": BookOpen,
  "heart-pulse": HeartPulse,
} as const;

export default function CampusLifePage() {
  return (
    <>
      {/* Editorial Campus Hero */}
      <PageHero
        breadcrumb={CAMPUS_LIFE_HERO.breadcrumb}
        eyebrow={CAMPUS_LIFE_HERO.eyebrow}
        title={CAMPUS_LIFE_HERO.title}
        titleAccent={CAMPUS_LIFE_HERO.titleAccent}
        subtitle={CAMPUS_LIFE_HERO.subtitle}
        description={CAMPUS_LIFE_HERO.description}
        ctaLabel="Explore Campus Facilities"
        ctaHref="#facilities"
        secondaryCtaLabel="Browse Campus Photos"
        secondaryCtaHref="#gallery"
        image={CAMPUS_LIFE_HERO.image}
        imagePosition="object-[center_32%]"
        theme="dark"
      />

      {/* Six Residential & Student Facilities */}
      <section
        id="facilities"
        aria-labelledby="life-at-chate-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Residential & Student Facilities"
              title="Six spaces that shape every residential day."
              description="From sunlit hostels and hygienic vegetarian dining to evening study wings and open sports fields, every part of campus is built for calm focus."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAMPUS_FACILITIES.map((facility, index) => {
              const Icon = FACILITY_ICONS[facility.icon];
              return (
                <Reveal
                  key={facility.id}
                  delay={(index % 3) * 0.07}
                  className="h-full"
                >
                  <CampusCard
                    id={facility.id}
                    variant="facility"
                    indexLabel={facility.indexLabel}
                    title={facility.title}
                    description={facility.description}
                    highlights={facility.highlights}
                    image={facility.image}
                    placeholderCaption={facility.placeholderCaption}
                    icon={<Icon className="h-4 w-4" aria-hidden="true" />}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Structured 5 AM – 11 PM Daily Residential Rhythm */}
      <section
        id="daily-rhythm"
        aria-labelledby="daily-rhythm-heading"
        className="border-y border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Daily Residential Rhythm"
              title="From morning exercise to quiet evening study."
              description="A predictable, mobile-free schedule replaces decision fatigue with steady focus, wholesome meals, and restorative sleep."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_DAILY_RHYTHM.map((slot, index) => (
              <Reveal key={slot.period} delay={index * 0.07} className="h-full">
                <MotionCard className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs transition-colors hover:border-[#B90016]/35">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-[#FBF0F1] px-3 py-1 text-xs font-semibold text-[#B90016]">
                        {slot.time}
                      </span>
                      <p className="mt-3 text-xs font-semibold text-[#5C5852]">
                        0{index + 1} · {slot.period}
                      </p>
                      <h3 className="mt-1.5 font-heading text-base font-semibold text-[#1C1B19]">
                        {slot.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                        {slot.detail}
                      </p>
                    </div>
                  </div>
                </MotionCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Authentic Filterable Campus Photo Gallery */}
      <section
        id="gallery"
        aria-labelledby="campus-gallery-heading"
        className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Campus Photo Essay"
              title="Unfiltered glimpses of life at Satara Deolai Parisar."
              description="Filter real photographs across residential wings, study halls, dining, classrooms, sports grounds, and mentorship sessions. Select any image to view full screen."
            />
          </Reveal>

          <div className="mt-8">
            <CampusGallery />
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA Banner */}
      <VirtualTourBanner
        eyebrow="Step Inside Online"
        title="Preview the study wings, dining hall, and sports field."
        description="Walk through our residential campus stop by stop before scheduling your family visit."
        ctaLabel="Launch Virtual Campus Tour"
      />

      {/* Compact Visit Banner */}
      <ContactBanner
        variant="compact"
        title="Experience an ordinary day on campus."
        description="Visit Satara Deolai Parisar to meet our wardens, inspect the hostels, and see student routines firsthand."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
