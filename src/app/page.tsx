import Image from "next/image";
import {
  HOME_VISIT_CTA,
  RESIDENTIAL_STORY,
} from "@/data/home";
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

      {/* 4. Residential Campus Experience (Warm Sand Editorial Photo Mosaic) */}
      <section
        aria-labelledby="residential-story-heading"
        className="border-y border-[#E6E0D6] bg-[#F3EFE9] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Narrative & Highlights */}
            <Reveal className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="h-0.5 w-7 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#B90016]">
                  {RESIDENTIAL_STORY.eyebrow}
                </span>
              </div>

              <h2
                id="residential-story-heading"
                className="font-editorial text-3xl font-medium leading-[1.15] text-[#1C1B19] sm:text-4xl"
              >
                {RESIDENTIAL_STORY.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#5C5852]">
                {RESIDENTIAL_STORY.description}
              </p>

              <dl className="mt-7 space-y-4 border-t border-[#E6E0D6] pt-6">
                {RESIDENTIAL_STORY.highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="font-heading text-sm font-bold text-[#1C1B19]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#5C5852]">
                      {item.detail}
                    </dd>
                  </div>
                ))}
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

            {/* Asymmetric Authentic Residential Photo Mosaic */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#E6E0D6] bg-white sm:col-span-2">
                  <Image
                    src={RESIDENTIAL_STORY.primaryImage.src}
                    alt={RESIDENTIAL_STORY.primaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    className="object-cover"
                  />
                </div>
                {RESIDENTIAL_STORY.secondaryImages.map((img) => (
                  <div
                    key={img.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E6E0D6] bg-white"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 340px"
                      className="object-cover"
                    />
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
