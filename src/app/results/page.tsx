import type { Metadata } from "next";
import { Info, Quote, Star, Trophy, Users } from "lucide-react";
import {
  COMMUNITY_STORY_SLOTS,
  RESULTS_BOARD_RECORDS_PLACEHOLDER,
  RESULTS_HERO,
  RESULTS_HIGHLIGHT_SLOTS,
  RESULTS_PLACEHOLDER_NOTICE,
} from "@/data/results";
import { PageHero } from "@/components/sections/PageHero";
import { StudentStoryCarousel } from "@/components/sections/StudentStoryCarousel";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Results & Student Stories",
  description:
    "Honest academic results verification registry and student, parent, and faculty stories framework for Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
};

const RESULT_ICONS = {
  trophy: Trophy,
  star: Star,
  users: Users,
} as const;

export default function ResultsPage() {
  return (
    <>
      {/* Editorial Outcomes Hero */}
      <PageHero
        breadcrumb={RESULTS_HERO.breadcrumb}
        eyebrow={RESULTS_HERO.eyebrow}
        title={RESULTS_HERO.title}
        titleAccent={RESULTS_HERO.titleAccent}
        subtitle={RESULTS_HERO.subtitle}
        description={RESULTS_HERO.description}
        ctaLabel={RESULTS_HERO.ctaLabel}
        ctaHref={RESULTS_HERO.ctaHref}
        secondaryCtaLabel="Request Official Records"
        secondaryCtaHref="/contact#book-visit"
        image={RESULTS_HERO.image}
        imagePosition="object-[74%_top]"
        theme="light"
      />

      {/* Transparent Integrity Notice */}
      <section aria-label="Official data notice" className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-5 sm:p-6">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FBF0F1] text-[#B90016]">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full bg-[#B90016] px-3 py-0.5 text-xs font-semibold text-white">
                  {RESULTS_PLACEHOLDER_NOTICE.badge}
                </span>
                <h2 className="font-heading text-sm font-bold text-[#1C1B19] sm:text-base">
                  {RESULTS_PLACEHOLDER_NOTICE.title}
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5852]">
                {RESULTS_PLACEHOLDER_NOTICE.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Story & Mentorship Carousel */}
      <StudentStoryCarousel showResultsLink={false} />

      {/* Board & Entrance Verification Registry */}
      <section
        id="board-results"
        aria-labelledby="student-success-heading"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              {/* Left Intro */}
              <div className="flex flex-col justify-center lg:col-span-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-0.5 w-6 rounded-full bg-[#B90016]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#B90016]">
                    Verification Status
                  </span>
                </div>
                <h2
                  id="student-success-heading"
                  className="mt-2.5 font-heading text-xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-2xl"
                >
                  Official examination tracks.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                  Every cohort metric listed below will reflect signed-off
                  school records once released for web publication.
                </p>
              </div>

              {/* Center 3-Track Status Card */}
              <div className="lg:col-span-6">
                <div className="grid h-full divide-y divide-[#E6E0D6] rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {RESULTS_HIGHLIGHT_SLOTS.map((slot) => {
                    const Icon = RESULT_ICONS[slot.icon];
                    return (
                      <div
                        key={slot.label}
                        className="flex flex-col items-center justify-center px-4 py-6 text-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#B90016] shadow-xs">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 font-heading text-lg font-semibold text-[#B90016]">
                          {slot.placeholderValue}
                        </span>
                        <span className="mt-1 font-heading text-sm font-semibold text-[#1C1B19]">
                          {slot.label}
                        </span>
                        <span className="mt-1.5 text-xs leading-snug text-[#5C5852]">
                          {slot.statusNote}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Reserved Quote Slot */}
              <div className="lg:col-span-3">
                <div className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-[#161514] p-6 text-white">
                  <div>
                    <Quote
                      className="h-6 w-6 text-[#FCEBED]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-heading text-lg font-semibold leading-snug text-white">
                      Verified student &amp; alumni voices will appear here upon
                      family consent.
                    </p>
                  </div>
                  <div className="mt-4 border-t border-white/15 pt-3">
                    <span className="block text-xs font-semibold text-[#FCEBED]">
                      Verified Quote Slot
                    </span>
                    <span className="mt-0.5 block text-xs text-white/75">
                      Awaiting school administration sign-off
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Examination Registry Table */}
            <div className="mt-12 overflow-hidden rounded-xl border border-[#E6E0D6] bg-white shadow-xs">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6E0D6] bg-[#FAF8F5] px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#1C1B19]">
                    Board &amp; Entrance Verification Registry
                  </h3>
                  <p className="text-xs text-[#5C5852]">
                    Official printed sheets may be inspected in person at the
                    Satara Deolai Parisar campus office.
                  </p>
                </div>
                <CTAButton
                  href="/contact#book-visit"
                  variant="outline-red"
                  size="sm"
                  className="w-full sm:w-auto"
                >
                  Request Official Result Sheet
                </CTAButton>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E6E0D6] bg-white text-xs font-bold text-[#5C5852]">
                    <tr>
                      <th scope="col" className="px-6 py-3.5">
                        Examination Track
                      </th>
                      <th scope="col" className="px-6 py-3.5">
                        Publication Status
                      </th>
                      <th scope="col" className="px-6 py-3.5">
                        How Families Can Verify
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E0D6]">
                    {RESULTS_BOARD_RECORDS_PLACEHOLDER.map((record) => (
                      <tr key={record.category} className="hover:bg-[#FAF8F5]">
                        <td className="px-6 py-4 font-semibold text-[#1C1B19]">
                          {record.category}
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-[#B90016]">
                          {record.academicCycle}
                        </td>
                        <td className="px-6 py-4 text-sm leading-relaxed text-[#5C5852]">
                          {record.summaryStatus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Open Verified Community Perspective Slots */}
      <section
        id="stories"
        aria-labelledby="community-stories-heading"
        className="border-t border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Community Voices"
              title="Three perspectives we keep space for."
              description="Rather than inventing sample testimonials, these cards reserve dedicated editorial space for verified first-person reflections approved by our students, parents, and faculty."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {COMMUNITY_STORY_SLOTS.map((story) => (
                <article
                  key={story.id}
                  className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#5C5852]">
                        {story.role}
                      </span>
                      <span className="rounded-full bg-[#FBF0F1] px-3 py-0.5 text-xs font-semibold text-[#B90016]">
                        {story.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-[#1C1B19]">
                      {story.heading}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                      {story.summary}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#E6E0D6] pt-4 text-xs font-medium text-[#5C5852]">
                    {story.attribution}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom Contact Banner */}
      <ContactBanner
        variant="full"
        eyebrow="Direct Academic Conversations"
        title="Review verified records in person."
        description="Sit down with our principal and coordinators at Satara Deolai Parisar to look through official printed cohort records and discuss your child's academic roadmap."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
