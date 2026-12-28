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
    "Four-step admission process, prospectus information, and admission enquiry for Classes 5 to 12 at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar.",
};

export default function AdmissionsPage() {
  return (
    <>
      {/* Admission Hero matching admissions.png */}
      <PageHero
        breadcrumb={ADMISSIONS_HERO.breadcrumb}
        eyebrow={ADMISSIONS_HERO.eyebrow}
        title={ADMISSIONS_HERO.title}
        subtitle={ADMISSIONS_HERO.subtitle}
        description={ADMISSIONS_HERO.description}
        ctaLabel={ADMISSIONS_HERO.ctaLabel}
        ctaHref={ADMISSIONS_HERO.ctaHref}
        secondaryCtaLabel="Take Virtual Tour"
        secondaryCtaHref="/virtual-tour"
        image={ADMISSIONS_HERO.image}
        imagePosition="object-[65%_center]"
        theme="dark"
      />

      {/* Four-Step Admission Process */}
      <AdmissionSteps variant="admissions" />

      {/* Split Cards Row: Admission Enquiry + Download Prospectus (matching admissions.png) */}
      <section
        aria-label="Admission enquiry and prospectus"
        className="border-t border-[#E6E8EC] bg-white py-10 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Left Admission Enquiry Direct Card */}
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5] p-6 sm:p-7">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="font-heading text-xl font-extrabold text-[#15171D]">
                        Admission Enquiry
                      </h2>
                      <p className="text-xs text-[#525866]">
                        Have a question? Get in touch with our admissions team.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3 text-sm text-[#15171D]">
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
                      <span className="text-[#9AA0AE]" aria-hidden="true">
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

                    <p className="text-xs leading-relaxed text-[#525866]">
                      {SITE_CONFIG.visitingHours}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <CTAButton href="/contact#book-visit" variant="outline-red">
                    Book a Campus Visit
                  </CTAButton>
                </div>
              </div>

              {/* Right Download Prospectus Card */}
              <ProspectusCard />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Eligibility & Online Admission Enquiry Form */}
      <section
        id="enquiry"
        aria-labelledby="admission-enquiry-form-heading"
        className="border-t border-[#E6E8EC] bg-[#F7F7F8] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  showRule
                  eyebrow="Before You Apply"
                  title="Key Admission Guidelines"
                  description="Our team guides every family personally on grade placement, academic boards, and residential hostel readiness."
                />

                <dl className="mt-7 space-y-4">
                  {ADMISSIONS_ELIGIBILITY.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-[#E6E8EC] bg-white p-4 shadow-xs"
                    >
                      <dt className="flex items-center gap-2 font-heading text-sm font-bold text-[#15171D]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#B90016]"
                          aria-hidden="true"
                        />
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 pl-6 text-xs leading-relaxed text-[#525866] sm:text-[13px]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7">
                <ContactForm
                  mode="admissions"
                  title="Admission Enquiry Form"
                  subtitle="Share your details below and our admissions office will help schedule a call or campus visit."
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Campus Visit CTA */}
      <ContactBanner
        variant="compact"
        title="See the classrooms and hostels in person."
        description="Schedule a guided visit to Satara Deolai Parisar, Chhatrapati Sambhajinagar with your family."
        ctaLabel="Plan Your Campus Visit"
        ctaHref="/contact#book-visit"
      />
    </>
  );
}
