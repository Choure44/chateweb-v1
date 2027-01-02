import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/data/media";
import { SITE_CONFIG } from "@/data/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a family campus visit or connect with the Satara Deolai Parisar admissions desk at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
};

export default function ContactPage() {
  return (
    <>
      {/* Editorial Contact Hero */}
      <PageHero
        breadcrumb="Contact"
        eyebrow="Campus Office & Family Visits"
        title="See an ordinary school day in"
        titleAccent="person."
        subtitle="Satara Deolai Parisar, Chhatrapati Sambhajinagar."
        description="A quiet walk through our classrooms, study wings, and dining hall answers more than any brochure. Call our coordinators or send a message below to choose a convenient day."
        image={MEDIA_ASSETS.campusBuilding}
        imagePosition="object-center"
        theme="dark"
      />

      {/* Contact Details + Validated Visit Form */}
      <section
        id="book-visit"
        aria-labelledby="get-in-touch-heading"
        className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              {/* Left Column: Direct Details & Directions */}
              <div className="lg:col-span-5" id="location">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-0.5 w-7 rounded-full bg-[#B90016]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-[#B90016]">
                    Direct Campus Desk
                  </span>
                </div>

                <h2
                  id="get-in-touch-heading"
                  className="mt-3 font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
                >
                  Reach the campus office.
                </h2>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#5C5852] sm:text-base">
                  Whether you are comparing Classes 5–12 boards or planning a
                  Saturday walkthrough with your child, our staff are ready to
                  help.
                </p>

                <ul className="mt-7 space-y-5">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#5C5852]">
                        Campus Address
                      </span>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-[#1C1B19]">
                        {SITE_CONFIG.addressLines[0]}
                        <br />
                        {SITE_CONFIG.addressLines[1]}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#5C5852]">
                        Admissions &amp; Office Helplines
                      </span>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#1C1B19]">
                        <a
                          href={SITE_CONFIG.phones[0].href}
                          className="transition-colors hover:text-[#B90016] hover:underline"
                        >
                          {SITE_CONFIG.phones[0].display}
                        </a>
                        <span className="text-[#5C5852]" aria-hidden="true">
                          |
                        </span>
                        <a
                          href={SITE_CONFIG.phones[1].href}
                          className="transition-colors hover:text-[#B90016] hover:underline"
                        >
                          {SITE_CONFIG.phones[1].display}
                        </a>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#5C5852]">
                        Official Email
                      </span>
                      <a
                        href={SITE_CONFIG.email.href}
                        className="mt-0.5 inline-block text-sm font-semibold text-[#1C1B19] transition-colors hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.email.display}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FBF0F1] text-[#B90016]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#5C5852]">
                        Visiting Hours
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#1C1B19]">
                        {SITE_CONFIG.visitingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Live Google Maps Campus Preview & Direct Link Card */}
                <div className="mt-8 overflow-hidden rounded-xl border border-[#E6E0D6] bg-white shadow-xs">
                  <div className="flex items-center justify-between gap-3 border-b border-[#E6E0D6] bg-[#FAF8F5] px-4 py-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#1C1B19]">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#B90016]"
                        aria-hidden="true"
                      />
                      Live Campus Map
                    </span>
                    <a
                      href={SITE_CONFIG.googleMapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#B90016] transition-colors hover:text-[#8E0012] hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="relative w-full bg-[#F3EFE9]">
                    <iframe
                      title="Chate Residential School & Jr. College campus location on Google Maps"
                      src={SITE_CONFIG.googleMapsEmbedUrl}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      className="block h-[260px] w-full border-0 sm:h-[300px]"
                    />
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#E6E0D6] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <p className="font-heading text-sm font-bold text-[#1C1B19]">
                        {SITE_CONFIG.schoolName}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5C5852]">
                        Beed Bypass Road, Satara Deolai Parisar, Chhatrapati
                        Sambhajinagar 431010
                      </p>
                      <a
                        href={SITE_CONFIG.googleMapsSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block break-all text-xs text-[#5C5852] transition-colors hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.googleMapsSearchUrl}
                      </a>
                    </div>

                    <a
                      href={SITE_CONFIG.googleMapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#B90016] bg-white px-4 py-2 text-xs font-semibold text-[#B90016] transition-colors hover:bg-[#B90016] hover:text-white"
                    >
                      Get Directions
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Contact / Visit Form */}
              <div className="lg:col-span-7">
                <ContactForm
                  mode="contact"
                  title="Arrange a Visit or Write to Us"
                  subtitle="Share your preferred visit window or questions about academics, hostels, and board options."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Helpful Next Steps Before Your Visit */}
      <section
        aria-label="Explore more before your visit"
        className="border-t border-[#E6E0D6] bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            <Link
              href="/about"
              className="group flex items-start justify-between gap-4 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-5 transition-colors hover:border-[#B90016]/35 hover:bg-white"
            >
              <div>
                <span className="text-xs font-semibold text-[#B90016]">
                  Since 1986
                </span>
                <h3 className="mt-1.5 font-heading text-base font-semibold text-[#1C1B19]">
                  Read Our Heritage &amp; Ethos
                </h3>
                <p className="mt-1 text-sm text-[#5C5852]">
                  Meet the trust and four-decade educational foundation behind
                  the campus.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#B90016] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/virtual-tour"
              className="group flex items-start justify-between gap-4 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-5 transition-colors hover:border-[#B90016]/35 hover:bg-white"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B90016]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview Online
                </span>
                <h3 className="mt-1.5 font-heading text-base font-semibold text-[#1C1B19]">
                  Walk Through Campus Stops
                </h3>
                <p className="mt-1 text-sm text-[#5C5852]">
                  Preview classrooms, hostels, dining hall, and grounds before
                  you drive over.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#B90016] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/admissions"
              className="group flex items-start justify-between gap-4 rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-5 transition-colors hover:border-[#B90016]/35 hover:bg-white"
            >
              <div>
                <span className="text-xs font-semibold text-[#B90016]">
                  Classes 5 to 12
                </span>
                <h3 className="mt-1.5 font-heading text-base font-semibold text-[#1C1B19]">
                  Review the Admission Journey
                </h3>
                <p className="mt-1 text-sm text-[#5C5852]">
                  See the four enrolment steps, grade tracks, and documents to
                  keep handy.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#B90016] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
