import type { Metadata } from "next";
import { CheckCircle2, Mail, Phone, PhoneCall } from "lucide-react";
import { ADMISSIONS_ELIGIBILITY, ADMISSIONS_HERO } from "@/data/admissions";
import { SITE_CONFIG } from "@/data/site";
import { PageHero } from "@/components/sections/PageHero";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { ProspectusCard } from "@/components/admissions/ProspectusCard";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Begin a family conversation for Classes 5 to 12 admissions, residential hostel enquiries, and campus visits at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
};

export default function AdmissionsPage() {
  return (
    <>
      {/* Editorial Admission Hero */}
      <PageHero
        breadcrumb={ADMISSIONS_HERO.breadcrumb}
        eyebrow={ADMISSIONS_HERO.eyebrow}
        title={ADMISSIONS_HERO.title}
        titleAccent={ADMISSIONS_HERO.titleAccent}
        subtitle={ADMISSIONS_HERO.subtitle}
        description={ADMISSIONS_HERO.description}
        ctaLabel={ADMISSIONS_HERO.ctaLabel}
        ctaHref={ADMISSIONS_HERO.ctaHref}
        secondaryCtaLabel="Preview Campus Online"
        secondaryCtaHref="/virtual-tour"
        image={ADMISSIONS_HERO.image}
        imagePosition="object-[65%_15%]"
        theme="dark"
      />

      {/* Four-Step Admission Journey */}
      <AdmissionSteps variant="admissions" />

      {/* Direct Helpline & Prospectus Split */}
      <section
        aria-label="Direct counselling and school prospectus"
        className="border-t border-[#E6E0D6] bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Direct Admissions Desk */}
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs font-semibold text-[#B90016]">
                        Direct Helpline
                      </span>
                      <h2 className="font-heading text-2xl font-semibold text-[#1C1B19]">
                        Speak with a Coordinator
                      </h2>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                    Prefer talking through grade openings, board alignment, and
                    hostel routines before submitting a form? Call our Satara
                    Deolai Parisar desk directly.
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#E6E0D6] pt-5 text-sm text-[#1C1B19]">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Phone
                        className="h-4 w-4 shrink-0 text-[#B90016]"
                        aria-hidden="true"
                      />
                      <a
                        href={SITE_CONFIG.phones[0].href}
                        className="font-semibold hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.phones[0].display}
                      </a>
                      <span className="text-[#5C5852]" aria-hidden="true">
                        |
                      </span>
                      <a
                        href={SITE_CONFIG.phones[1].href}
                        className="font-semibold hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.phones[1].display}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Mail
                        className="h-4 w-4 shrink-0 text-[#B90016]"
                        aria-hidden="true"
                      />
                      <a
                        href={SITE_CONFIG.email.href}
                        className="font-medium hover:text-[#B90016] hover:underline"
                      >
                        {SITE_CONFIG.email.display}
                      </a>
                    </div>

                    <p className="text-xs leading-relaxed text-[#5C5852]">
                      {SITE_CONFIG.visitingHours}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <CTAButton
                    href="/contact#book-visit"
                    variant="outline-red"
                    className="w-full sm:w-auto"
                  >
                    Book a Visit
                  </CTAButton>
                </div>
              </div>

              {/* Official Prospectus Request Card */}
              <ProspectusCard />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eligibility Checklist & Online Enquiry Form */}
      <section
        id="enquiry"
        aria-labelledby="admission-enquiry-form-heading"
        className="border-t border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  showRule
                  eyebrow="Before You Apply"
                  title="Practical details for parents & students."
                  description="We keep admission requirements straightforward so your family can focus on whether Chate feels like the right home for the next academic chapter."
                />

                <dl className="mt-7 space-y-4">
                  {ADMISSIONS_ELIGIBILITY.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#E6E0D6] bg-white p-4 shadow-xs"
                    >
                      <dt className="flex items-center gap-2 font-heading text-sm font-semibold text-[#1C1B19]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#B90016]"
                          aria-hidden="true"
                        />
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 pl-6 text-sm leading-relaxed text-[#5C5852]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  mode="admissions"
                  title="Share Your Admission Enquiry"
                  subtitle="Tell us your child's grade and residential preference—our admissions office will follow up to schedule a personal briefing or campus visit."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Compact Campus Visit CTA */}
      <ContactBanner
        variant="compact"
        title="Walk the classrooms and hostels before you decide."
        description="Bring your child along to Satara Deolai Parisar so both parent and student feel confident in the next step."
        ctaLabel="Book a Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
