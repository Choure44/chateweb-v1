import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CTAButton } from "@/components/ui/CTAButton";

interface ContactBannerProps {
  variant?: "full" | "compact";
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

function SchoolBuildingLineArt({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 96 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        compact
          ? "h-12 w-14 shrink-0 text-white"
          : "h-16 w-20 shrink-0 text-white sm:h-20 sm:w-24"
      }
      aria-hidden="true"
    >
      <path
        d="M14 28L48 12L82 28"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M48 6V12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M48 7H55L53 10.5H48"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <rect
        x="16"
        y="28"
        width="64"
        height="40"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <rect
        x="34"
        y="22"
        width="28"
        height="46"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M43 68V54C43 51.2 45.2 49 48 49C50.8 49 53 51.2 53 54V68"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect x="22" y="35" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1.8" />
      <rect x="22" y="50" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1.8" />
      <rect x="67" y="35" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1.8" />
      <rect x="67" y="50" width="7" height="9" rx="1" stroke="currentColor" strokeWidth="1.8" />
      <rect x="42" y="29" width="12" height="10" rx="1" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 68H88" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function ContactBanner({
  variant = "full",
  eyebrow = "Satara Deolai Parisar",
  title = "Experience an ordinary school day in person.",
  description = "Walk the classrooms, dining hall, and hostels with our educators—and ask every question that matters to your family.",
  ctaLabel = "Book a Visit",
  ctaHref = "/contact#book-visit",
}: ContactBannerProps) {
  if (variant === "compact") {
    return (
      <section aria-label={title} className="bg-[#B90016] text-white">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <div className="hidden opacity-90 sm:block">
              <SchoolBuildingLineArt compact />
            </div>
            <div>
              <h2 className="font-editorial text-2xl font-medium leading-tight text-white sm:text-3xl">
                {title}
              </h2>
              {description && (
                <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-white/85">
                  {description}
                </p>
              )}
            </div>
          </div>

          <CTAButton
            href={ctaHref}
            variant="white"
            size="md"
            className="w-full sm:w-auto"
          >
            {ctaLabel}
          </CTAButton>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="contact-banner-heading"
      className="bg-[#B90016] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left architectural icon + message */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:col-span-5">
            <SchoolBuildingLineArt />
            <div>
              <p className="text-sm font-semibold text-[#FCEBED]">{eyebrow}</p>
              <h2
                id="contact-banner-heading"
                className="mt-1 font-editorial text-3xl font-medium leading-[1.12] text-white sm:text-4xl"
              >
                {title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                {description}
              </p>
            </div>
          </div>

          {/* Center white CTA button */}
          <div className="flex lg:col-span-3 lg:justify-center">
            <CTAButton
              href={ctaHref}
              variant="white"
              size="md"
              className="w-full sm:w-auto"
            >
              {ctaLabel}
            </CTAButton>
          </div>

          {/* Right direct school contact block */}
          <div className="space-y-3 border-t border-white/20 pt-6 text-sm text-white lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FCEBED]"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-white">
                {SITE_CONFIG.addressLines[0]}
                <br />
                {SITE_CONFIG.addressLines[1]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Phone
                className="h-4 w-4 shrink-0 text-[#FCEBED]"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-white">
                <a
                  href={SITE_CONFIG.phones[0].href}
                  className="hover:underline underline-offset-4"
                >
                  {SITE_CONFIG.phones[0].display}
                </a>
                <span className="text-white/80" aria-hidden="true">
                  |
                </span>
                <a
                  href={SITE_CONFIG.phones[1].href}
                  className="hover:underline underline-offset-4"
                >
                  {SITE_CONFIG.phones[1].display}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail
                className="h-4 w-4 shrink-0 text-[#FCEBED]"
                aria-hidden="true"
              />
              <a
                href={SITE_CONFIG.email.href}
                className="text-xs font-medium text-white hover:underline underline-offset-4"
              >
                {SITE_CONFIG.email.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
