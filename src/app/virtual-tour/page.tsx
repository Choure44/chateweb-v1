import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarCheck2, Compass, ShieldCheck } from "lucide-react";
import { VirtualTourViewer } from "@/components/tour/VirtualTourViewer";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CTAButton } from "@/components/ui/CTAButton";

export const metadata: Metadata = {
  title: "Virtual Campus Tour",
  description:
    "Explore Chate Residential School & Jr. College in Chhatrapati Sambhajinagar through our interactive virtual campus stop selector before booking an in-person visit.",
};

export default function VirtualTourPage() {
  return (
    <>
      {/* Dedicated Immersive Tour Viewer + Campus Location Selector */}
      <VirtualTourViewer />

      {/* What to Expect During an In-Person Visit */}
      <section
        aria-labelledby="in-person-visit-heading"
        className="bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold text-[#B90016]">
                From Screen to Campus
              </span>
              <h2
                id="in-person-visit-heading"
                className="mt-2 font-heading text-2xl font-extrabold text-[#15171D] sm:text-3xl"
              >
                Continue your tour in person.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                A virtual preview is the best way to get oriented — visiting in
                person lets your family experience the classrooms, hostel care,
                and faculty warmth firsthand.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFD3DC] px-5 py-2.5 text-sm font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Home
              </Link>
              <CTAButton href="/contact#book-visit">
                Book a Campus Visit
              </CTAButton>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] p-5">
              <Compass
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-bold text-[#15171D]">
                Guided Walkthrough
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525866] sm:text-[13.5px]">
                Tour academic classrooms, outdoor sports grounds, and
                supervised residential wings with a school coordinator.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] p-5">
              <ShieldCheck
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-bold text-[#15171D]">
                Meet Faculty &amp; Wardens
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525866] sm:text-[13.5px]">
                Ask questions about daily routines, academic mentoring, meals,
                and safety directly to the people caring for students.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] p-5">
              <CalendarCheck2
                className="h-5 w-5 text-[#B90016]"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-heading text-base font-bold text-[#15171D]">
                Personal Admission Counselling
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525866] sm:text-[13.5px]">
                Discuss Classes 5–12 pathways, board options, and the four-step
                enrolment journey tailored to your child.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactBanner
        variant="compact"
        title="Ready to visit Chate Residential School & Jr. College?"
        description="Book a family tour at Satara Deolai Parisar, Chhatrapati Sambhajinagar."
        ctaLabel="Book Your Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
