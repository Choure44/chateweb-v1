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
import { ContactBanner } from "@/components/sections/ContactBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Results & Student Stories",
  description:
    "Academic results overview and student, parent, and faculty stories framework for Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
};

const RESULT_ICONS = {
  trophy: Trophy,
  star: Star,
  users: Users,
} as const;

export default function ResultsPage() {
  return (
    <>
      {/* Achievement-focused Hero matching results-stories.png */}
      <PageHero
        breadcrumb={RESULTS_HERO.breadcrumb}
        eyebrow={RESULTS_HERO.eyebrow}
        title={RESULTS_HERO.title}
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

      {/* Transparent Official Data Notice */}
      <section aria-label="Official data notice" className="bg-white pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5] p-5 sm:p-6">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B90016]"
              aria-hidden="true"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#B90016] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  {RESULTS_PLACEHOLDER_NOTICE.badge}
                </span>
                <h2 className="font-heading text-sm font-bold text-[#15171D] sm:text-base">
                  {RESULTS_PLACEHOLDER_NOTICE.title}
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3F4552] sm:text-sm">
                {RESULTS_PLACEHOLDER_NOTICE.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Success Summary Band (layout faithful to results-stories.png with honest placeholders) */}
      <section
        id="board-results"
        aria-labelledby="student-success-heading"
        className="bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              {/* Left Intro */}
              <div className="flex flex-col justify-center lg:col-span-3">
                <span className="text-sm font-semibold text-[#B90016]">
                  Student Success
                </span>
                <h2
                  id="student-success-heading"
                  className="mt-2 font-heading text-2xl font-extrabold leading-tight text-[#15171D]"
                >
                  Shining in Academics &amp; Beyond
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                  Focused classroom mentoring and disciplined residential study
                  prepare students for board and entrance examinations.
                </p>
              </div>

              {/* Center 3-Metric Placeholder Card */}
              <div className="lg:col-span-6">
                <div className="grid h-full divide-y divide-[#E6E8EC] rounded-2xl border border-[#E6E8EC] bg-white shadow-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {RESULTS_HIGHLIGHT_SLOTS.map((slot) => {
                    const Icon = RESULT_ICONS[slot.icon];
                    return (
                      <div
                        key={slot.label}
                        className="flex flex-col items-center justify-center px-4 py-6 text-center"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCEBED] text-[#B90016]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="mt-3 font-heading text-2xl font-extrabold text-[#B90016]">
                          {slot.placeholderValue}
                        </span>
                        <span className="mt-1 font-heading text-sm font-bold text-[#15171D]">
                          {slot.label}
                        </span>
                        <span className="mt-1.5 text-[11px] leading-snug text-[#6E7482]">
                          {slot.statusNote}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Soft Pink Testimonial Placeholder Box */}
              <div className="lg:col-span-3">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5] p-6">
                  <div>
                    <Quote
                      className="h-6 w-6 text-[#B90016]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-heading text-base font-bold leading-snug text-[#15171D]">
                      Official verified student &amp; alumni testimonials will be
                      featured here.
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#F2CFD4] pt-3">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#B90016]">
                      Placeholder Quote Slot
                    </span>
                    <span className="mt-0.5 block text-xs text-[#525866]">
                      Awaiting school-approved release
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Structured Official Board Results Placeholder Table */}
            <div className="mt-12 overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white shadow-xs">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E6E8EC] bg-[#F7F7F8] px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#15171D]">
                    Board &amp; Competitive Results Registry (Placeholder)
                  </h3>
                  <p className="text-xs text-[#525866]">
                    Structured slots ready for official annual examination records.
                  </p>
                </div>
                <CTAButton href="/contact#book-visit" variant="outline-red" size="sm">
                  Request Latest Result Sheet
                </CTAButton>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E6E8EC] bg-white text-xs font-bold uppercase tracking-wider text-[#525866]">
                    <tr>
                      <th scope="col" className="px-6 py-3.5">
                        Examination Track
                      </th>
                      <th scope="col" className="px-6 py-3.5">
                        Academic Cycle
                      </th>
                      <th scope="col" className="px-6 py-3.5">
                        Official Record Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E8EC]">
                    {RESULTS_BOARD_RECORDS_PLACEHOLDER.map((record) => (
                      <tr key={record.category} className="hover:bg-[#FDF4F5]/40">
                        <td className="px-6 py-4 font-semibold text-[#15171D]">
                          {record.category}
                        </td>
                        <td className="px-6 py-4 text-xs font-medium text-[#B90016]">
                          {record.academicCycle}
                        </td>
                        <td className="px-6 py-4 text-xs leading-relaxed text-[#525866] sm:text-sm">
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

      {/* Student, Parent & Teacher Stories (Clearly Labelled Placeholder Cards) */}
      <section
        id="stories"
        aria-labelledby="community-stories-heading"
        className="border-t border-[#E6E8EC] bg-[#F7F7F8] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              showRule
              eyebrow="Student, Parent & Teacher Voices"
              title="Stories from the Chate community."
              description="Below are clearly marked placeholder story slots reserved for verified voices from our residential students, parents, and educators."
            />

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {COMMUNITY_STORY_SLOTS.map((story) => (
                <article
                  key={story.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-[#E6E8EC] bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#B90016]">
                        {story.role}
                      </span>
                      <span className="rounded-full border border-[#F2CFD4] bg-[#FDF4F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#8E0012]">
                        {story.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-heading text-lg font-bold text-[#15171D]">
                      {story.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                      {story.summary}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#E6E8EC] pt-3.5 text-xs font-medium text-[#6E7482]">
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
        eyebrow="Transparent Conversations"
        title="Speak with our academic team."
        description="Visit the campus or call our office to review verified board track records and discuss your child's learning goals."
        ctaLabel="Plan Your Campus Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
