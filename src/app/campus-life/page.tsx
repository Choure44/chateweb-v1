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
    "Residential hostel living, morning yoga, outdoor sports, personal mentoring, campus dining hall, and photo gallery at Chate Residential School & Jr. College.",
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
      {/* Campus Hero */}
      <PageHero
        breadcrumb={CAMPUS_LIFE_HERO.breadcrumb}
        eyebrow={CAMPUS_LIFE_HERO.eyebrow}
        title={CAMPUS_LIFE_HERO.title}
        subtitle={CAMPUS_LIFE_HERO.subtitle}
        description={CAMPUS_LIFE_HERO.description}
        ctaLabel="Explore Facilities"
        ctaHref="#facilities"
        secondaryCtaLabel="Campus Photo Gallery"
        secondaryCtaHref="#gallery"
        image={CAMPUS_LIFE_HERO.image}
        imagePosition="object-[center_32%]"
        theme="dark"
      />

      {/* Life at Chate — 6 Real Photo Facility Cards */}
      <section
        id="facilities"
        aria-labelledby="life-at-chate-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Residential & Student Facilities"
              title="Life at Chate"
              description="A vibrant, well-supervised campus life that nurtures talent, builds daily discipline, and helps residential learners feel supported."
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
                    shortSubtitle={facility.shortSubtitle}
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

      {/* Interactive Filterable Real Campus Photo Gallery */}
      <section
        id="gallery"
        aria-labelledby="campus-gallery-heading"
        className="border-t border-[#E6E8EC] bg-[#F7F7F8] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Campus Moments"
              title="Inside the Chate Residential Campus"
              description="Explore authentic views of our aerial campus, hostel rooms, evening study wings, dining hall, morning yoga, and personal mentoring sessions. Click any photograph to inspect full screen."
            />
          </Reveal>

          <div className="mt-8">
            <CampusGallery />
          </div>
        </div>
      </section>

      {/* Structured Daily Residential Rhythm */}
      <section
        aria-labelledby="daily-rhythm-heading"
        className="border-t border-[#E6E8EC] bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Daily Discipline"
              title="A balanced daily routine."
              description="Predictable structure gives residential learners clarity, energy, and time for both academics and recreation."
            />
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPUS_DAILY_RHYTHM.map((slot, index) => (
              <Reveal key={slot.period} delay={index * 0.07} className="h-full">
                <MotionCard className="h-full">
                  <div className="h-full rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] p-5 shadow-xs transition-colors hover:border-[#F2CFD4] hover:bg-white">
                    <span className="inline-flex items-center rounded-full bg-[#FCEBED] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#B90016]">
                      0{index + 1} · {slot.period}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold text-[#15171D]">
                      {slot.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#525866] sm:text-[13.5px]">
                      {slot.detail}
                    </p>
                  </div>
                </MotionCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA Banner */}
      <VirtualTourBanner
        eyebrow="Preview the Campus"
        title="See our classrooms, hostels, dining hall, and grounds."
        description="Explore the Chate Residential School & Jr. College campus stop-by-stop before scheduling your family visit."
        ctaLabel="Explore Virtual Campus Tour"
      />

      {/* Compact Visit Banner */}
      <ContactBanner
        variant="compact"
        title="A place to learn, play and belong."
        description="Walk through the hostel facilities and campus grounds in person with our team."
        ctaLabel="Book a Campus Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
