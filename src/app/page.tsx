import Image from "next/image";
import { Bed, BookOpen, Utensils } from "lucide-react";
import {
  HOME_VISIT_CTA,
  RESIDENTIAL_STORY,
} from "@/data/home";

const RESIDENTIAL_FEATURE_ICONS = [Bed, BookOpen, Utensils] as const;
const RESIDENTIAL_SECONDARY_LABELS = ["Dormitory life", "Dining hall"] as const;
import { HeroSlider } from "@/components/sections/HeroSlider";
import { EditorialPhilosophy } from "@/components/sections/EditorialPhilosophy";
import { AcademicJourneyTabs } from "@/components/sections/AcademicJourneyTabs";
import { LearnersAchievementCarousel } from "@/components/sections/LearnersAchievementCarousel";
import { CommunityAndBlogsSection } from "@/components/sections/CommunityAndBlogsSection";
import { AdmissionSteps } from "@/components/sections/AdmissionSteps";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CTAButton } from "@/components/ui/CTAButton";
import { Reveal } from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <>
      {/* 1. Cinematic Hero Slider */}
      <HeroSlider />

      {/* 2. Chate Philosophy & Dual-Audience Switcher (Parents / Students) */}
      <EditorialPhilosophy />

      {/* 3. Academic Learning Journey (Interactive Stage Tabs) */}
      <AcademicJourneyTabs />

      {/* 4. Residential Campus Experience (Dotted Warm Sand Photo Mosaic) */}
      <section
        aria-labelledby="residential-story-heading"
        className="residential-dot-pattern border-y border-[#E6E0D6] py-14 sm:py-18 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative & White Feature Cards */}
            <Reveal className="lg:col-span-5">
              <h2
                id="residential-story-heading"
                className="font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                {RESIDENTIAL_STORY.eyebrow}
              </h2>

              <p className="mt-4 text-[15px] leading-[1.75] text-[#5C5852] sm:text-base">
                {RESIDENTIAL_STORY.description}
              </p>

              <dl className="mt-7 space-y-3">
                {RESIDENTIAL_STORY.highlights.map((item, idx) => {
                  const Icon = RESIDENTIAL_FEATURE_ICONS[idx] ?? Bed;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4 rounded-2xl border border-[#E6E0D6] bg-white px-4 py-3.5 shadow-[0_6px_18px_-12px_rgba(28,27,25,0.14)]"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCEBED] text-[#B90016]"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <dt className="font-heading text-sm font-semibold text-[#1C1B19]">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 text-sm leading-[1.7] text-[#5C5852]">
                          {item.detail}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-7">
                <CTAButton
                  href={RESIDENTIAL_STORY.ctaHref}
                  className="w-full sm:w-auto"
                >
                  {RESIDENTIAL_STORY.ctaLabel}
                </CTAButton>
              </div>
            </Reveal>

            {/* Right Framed Photo Mosaic with Curved Corner & Red Accent Block */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="grid gap-4 pt-3.5 pr-3.5 sm:grid-cols-2 sm:pt-4 sm:pr-4">
                <div className="relative sm:col-span-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3.5 -top-3.5 h-[58%] w-[46%] rounded-[24px] bg-[#B90016] sm:-right-4 sm:-top-4"
                  />
                  <div className="relative aspect-[16/10] overflow-hidden rounded-tl-[96px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[20px] border-[6px] border-white bg-white shadow-[0_18px_40px_-20px_rgba(28,27,25,0.28)] sm:rounded-tl-[130px]">
                    <Image
                      src={RESIDENTIAL_STORY.primaryImage.src}
                      alt={RESIDENTIAL_STORY.primaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 700px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-3.5 left-3.5 inline-flex items-center rounded-full bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-[#1C1B19] shadow-sm">
                      Hostel rooms
                    </span>
                  </div>
                </div>

                {RESIDENTIAL_STORY.secondaryImages.map((img, idx) => (
                  <div
                    key={img.src}
                    className="relative aspect-[16/10] overflow-hidden rounded-[20px] border-[6px] border-white bg-white shadow-[0_16px_34px_-18px_rgba(28,27,25,0.26)]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 340px"
                      className="object-cover"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-white px-3.5 py-1.5 font-heading text-xs font-semibold text-[#1C1B19] shadow-sm">
                      {RESIDENTIAL_SECONDARY_LABELS[idx]}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Learners' Achievement Auto-Sliding Carousel */}
      <LearnersAchievementCarousel />

      {/* 6. Instagram Community & Blogs Corner */}
      <CommunityAndBlogsSection />

      {/* 7. Admissions Journey */}
      <AdmissionSteps variant="home" />

      {/* 8. Campus Visit CTA */}
      <ContactBanner
        variant="full"
        eyebrow={HOME_VISIT_CTA.eyebrow}
        title={HOME_VISIT_CTA.title}
        description={HOME_VISIT_CTA.description}
        ctaLabel={HOME_VISIT_CTA.ctaLabel}
        ctaHref={HOME_VISIT_CTA.ctaHref}
      />
    </>
  );
}
