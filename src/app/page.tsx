import Image from "next/image";
import {
  HOME_VISIT_CTA,
  RESIDENTIAL_STORY,
  SPORTS_DEVELOPMENT,
} from "@/data/home";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { EditorialPhilosophy } from "@/components/sections/EditorialPhilosophy";
import { AcademicJourneyTabs } from "@/components/sections/AcademicJourneyTabs";
import { StudentStoryCarousel } from "@/components/sections/StudentStoryCarousel";
import { VirtualTourBanner } from "@/components/sections/VirtualTourBanner";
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

      {/* 5. Sports & Student Development (Dark Warm-Charcoal Editorial Showcase) */}
      <section
        aria-labelledby="sports-development-heading"
        className="bg-[#161514] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Sports Photography Pair */}
            <Reveal className="order-2 lg:order-1 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-12">
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-white/10 sm:col-span-7">
                  <Image
                    src={SPORTS_DEVELOPMENT.primaryImage.src}
                    alt={SPORTS_DEVELOPMENT.primaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 sm:col-span-5 sm:aspect-auto">
                  <Image
                    src={SPORTS_DEVELOPMENT.secondaryImage.src}
                    alt={SPORTS_DEVELOPMENT.secondaryImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 300px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </Reveal>

            {/* Editorial Narrative */}
            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-5">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="h-0.5 w-7 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#FCEBED]">
                  {SPORTS_DEVELOPMENT.eyebrow}
                </span>
              </div>

              <h2
                id="sports-development-heading"
                className="font-editorial text-3xl font-medium leading-[1.15] text-white sm:text-4xl"
              >
                {SPORTS_DEVELOPMENT.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-white/80">
                {SPORTS_DEVELOPMENT.description}
              </p>

              <div className="mt-7 space-y-4 border-t border-white/15 pt-6">
                {SPORTS_DEVELOPMENT.pillars.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="font-heading text-sm font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/80">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <CTAButton
                  href={SPORTS_DEVELOPMENT.ctaHref}
                  variant="white"
                  className="w-full sm:w-auto"
                >
                  {SPORTS_DEVELOPMENT.ctaLabel}
                </CTAButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Student Achievements & Stories Carousel */}
      <StudentStoryCarousel />

      {/* 7. Virtual Campus Exploration */}
      <VirtualTourBanner />

      {/* 8. Admissions Journey */}
      <AdmissionSteps variant="home" />

      {/* 9. Campus Visit CTA */}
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
