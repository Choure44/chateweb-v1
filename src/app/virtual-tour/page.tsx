import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarCheck2, Compass, ShieldCheck } from "lucide-react";
import { VirtualTourViewer } from "@/components/tour/VirtualTourViewer";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CTAButton } from "@/components/ui/CTAButton";

export const metadata: Metadata = {
  title: "Virtual Campus Tour",
  description:
    "Explore Chate Residential School & Jr. College in Chhatrapati Sambhajinagar stop by stop through our interactive campus tour viewer before visiting in person.",
};

export default function VirtualTourPage() {
  return (
    <>
      {/* Dedicated Immersive Tour Viewer + Campus Location Selector */}
      <VirtualTourViewer />

      {/* From Screen to Campus Bridge */}
      <section
        aria-labelledby="in-person-visit-heading"
        className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-0.5 w-7 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#B90016]">
                  From Screen to Campus
                </span>
              </div>
              <h2
                id="in-person-visit-heading"
                className="mt-3 font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                Screens show the spaces. A visit shows the warmth.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#5C5852] sm:text-base">
                Once you have previewed the stops above, come spend an hour at
                Satara Deolai Parisar to talk with teachers, observe a class,
                and let your child picture life on campus.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E0D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1B19] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
              <CTAButton
                href="/contact#book-visit"
                className="w-full sm:w-auto"
              >
                Book a Visit
              </CTAButton>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-[#E6E0D6] bg-white p-6">
              <Compass
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-semibold text-[#1C1B19]">
                Walk Every Wing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                Step inside academic classrooms, quiet evening study halls,
                separate boys &amp; girls hostels, and the communal dining hall.
              </p>
            </div>

            <div className="rounded-xl border border-[#E6E0D6] bg-white p-6">
              <ShieldCheck
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-semibold text-[#1C1B19]">
                Meet Faculty &amp; Wardens
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                Speak candidly with the subject mentors and residential wardens
                who look after academic discipline and daily well-being.
              </p>
            </div>

            <div className="rounded-xl border border-[#E6E0D6] bg-white p-6">
              <CalendarCheck2
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-semibold text-[#1C1B19]">
                Tailored Grade Guidance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                Compare CBSE and Maharashtra State Board options and clarify the
                four-step enrolment timeline for Classes 5 to 12.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactBanner
        variant="compact"
        title="Ready to step onto the Satara Deolai Parisar campus?"
        description="Choose a weekday or Saturday morning to tour Chate Residential School & Jr. College with your family."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
