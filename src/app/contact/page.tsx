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
    "Contact Chate Residential School & Jr. College in Satara Deolai Parisar, Chhatrapati Sambhajinagar to book a campus visit or submit an admission enquiry.",
};

export default function ContactPage() {
  return (
    <>
      {/* Contact Hero matching contact.png with real Chate aerial campus */}
      <PageHero
        breadcrumb="Contact"
        eyebrow="Campus Office & Visits"
        title="Contact"
        subtitle="We'd love to hear from you."
        description="Reach out with questions about Classes 5 to 12, residential hostel care, or to plan an in-person campus visit."
        image={MEDIA_ASSETS.chateCampusAerial}
        imagePosition="object-bottom"
        theme="dark"
      />

      {/* Main Two-Column Contact Info + Validated Enquiry Form matching contact.png */}
      <section
        id="book-visit"
        aria-labelledby="get-in-touch-heading"
        className="bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              {/* Left Column: School Contact Details & Map Placeholder */}
              <div className="lg:col-span-5" id="location">
                <h2
                  id="get-in-touch-heading"
                  className="font-heading text-2xl font-extrabold text-[#15171D] sm:text-3xl"
                >
                  Get in Touch
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#525866] sm:text-[15px]">
                  Have a question or want to plan a visit? Reach out to our
                  campus office directly.
                </p>

                <ul className="mt-7 space-y-5">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#6E7482]">
                        Campus Address
                      </span>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-[#15171D]">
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
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#6E7482]">
                        Telephone
                      </span>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#15171D]">
                        <a
                          href={SITE_CONFIG.phones[0].href}
                          className="transition-colors hover:text-[#B90016] hover:underline"
                        >
                          {SITE_CONFIG.phones[0].display}
                        </a>
                        <span className="text-[#C5C9D3]" aria-hidden="true">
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
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#6E7482]">
                        Email
                      </span>
                      <a
                        href={SITE_CONFIG.email.href}
                        className="mt-0.5 inline-block text-sm font-semibold text-[#15171D] transition-colors hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.email.display}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEBED] text-[#B90016]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-[#6E7482]">
                        Visiting Hours
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-[#3F4552]">
                        {SITE_CONFIG.visitingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                {/* Official Map Embed Placeholder matching contact.png placement */}
                <div className="mt-8 overflow-hidden rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8]">
                  <div className="map-grid-pattern relative flex flex-col items-center justify-center px-5 py-8 text-center">
                    <span className="inline-flex items-center rounded-full border border-[#F2CFD4] bg-white px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#8E0012]">
                      Map Embed Placeholder
                    </span>

                    <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#B90016] text-white shadow-sm">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </div>

                    <p className="mt-3 font-heading text-sm font-bold text-[#15171D]">
                      {SITE_CONFIG.schoolName}
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#525866]">
                      Beed Bypass Road, {SITE_CONFIG.shortLocation}
                    </p>

                    <a
                      href={SITE_CONFIG.googleMapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#CFD3DC] bg-white px-4 py-1.5 text-xs font-semibold text-[#15171D] transition-colors hover:border-[#B90016] hover:text-[#B90016]"
                    >
                      Open Directions in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  <div className="border-t border-[#E6E8EC] bg-white px-4 py-2.5 text-center text-[11px] text-[#6E7482]">
                    Official interactive Google Maps iframe embed will be placed
                    here once verified embed code is provided.
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Contact / Visit Enquiry Form */}
              <div className="lg:col-span-7">
                <ContactForm
                  mode="contact"
                  title="Send Us a Message"
                  subtitle="Book a campus visit or ask about academics, hostels, and admissions."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Secondary Navigation Helper Strip */}
      <section
        aria-label="Explore more before your visit"
        className="border-t border-[#E6E8EC] bg-[#F7F7F8] py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            <Link
              href="/virtual-tour"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E6E8EC] bg-white p-5 transition-colors hover:border-[#F2CFD4]"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B90016]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Preview Online
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#15171D]">
                  Take the Virtual Campus Tour
                </h3>
                <p className="mt-1 text-xs text-[#525866]">
                  Explore campus stops before your in-person visit.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#B90016] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/admissions"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E6E8EC] bg-white p-5 transition-colors hover:border-[#F2CFD4]"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B90016]">
                  Step-by-Step Guide
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#15171D]">
                  Four-Step Admission Process
                </h3>
                <p className="mt-1 text-xs text-[#525866]">
                  Review eligibility, documents, and counselling stages.
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[#B90016] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/campus-life"
              className="group flex items-start justify-between gap-4 rounded-2xl border border-[#E6E8EC] bg-white p-5 transition-colors hover:border-[#F2CFD4]"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B90016]">
                  Residential Living
                </span>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#15171D]">
                  Explore Campus Life &amp; Hostels
                </h3>
                <p className="mt-1 text-xs text-[#525866]">
                  See how daily routine, sports, and mentoring work together.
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
