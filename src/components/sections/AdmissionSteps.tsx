import { ArrowRight } from "lucide-react";
import { ADMISSION_STEPS } from "@/data/admissions";
import { HOME_ADMISSIONS_PREVIEW } from "@/data/home";
import { CTAButton } from "@/components/ui/CTAButton";
import { MotionCard } from "@/components/ui/MotionCard";
import { Reveal } from "@/components/ui/Reveal";

interface AdmissionStepsProps {
  variant?: "home" | "admissions";
}

export function AdmissionSteps({ variant = "home" }: AdmissionStepsProps) {
  if (variant === "home") {
    return (
      <section
        id="admissions"
        aria-labelledby="home-admissions-heading"
        className="border-y border-[#E6E0D6] bg-[#F3EFE9]"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Intro Column */}
            <Reveal className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="h-0.5 w-7 rounded-full bg-[#B90016]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#B90016]">
                  {HOME_ADMISSIONS_PREVIEW.eyebrow}
                </span>
              </div>
              <h2
                id="home-admissions-heading"
                className="mt-3 font-editorial text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-[#1C1B19] sm:text-4xl"
              >
                {HOME_ADMISSIONS_PREVIEW.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#5C5852] sm:text-base">
                {HOME_ADMISSIONS_PREVIEW.description}
              </p>
              <div className="mt-6">
                <CTAButton
                  href={HOME_ADMISSIONS_PREVIEW.cta.href}
                  className="w-full sm:w-auto"
                >
                  {HOME_ADMISSIONS_PREVIEW.cta.label}
                </CTAButton>
              </div>
            </Reveal>

            {/* Right 4 Connected Step Cards */}
            <div className="lg:col-span-8">
              <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {ADMISSION_STEPS.map((step, index) => (
                  <Reveal key={step.number} delay={index * 0.07} className="h-full">
                    <MotionCard className="h-full">
                      <li className="relative flex h-full flex-col items-center rounded-xl border border-[#E6E0D6] bg-white px-4 pt-7 pb-5 text-center shadow-xs transition-shadow hover:border-[#B90016]/35 hover:shadow-md">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B90016] font-heading text-sm font-bold text-white shadow-xs">
                          {step.number}
                        </span>

                        <h3 className="mt-3.5 font-heading text-base font-bold text-[#1C1B19]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">
                          {step.description}
                        </p>

                        {index < ADMISSION_STEPS.length - 1 && (
                          <span
                            className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6E0D6] bg-[#FAF8F5] text-[#B90016] xl:flex"
                            aria-hidden="true"
                          >
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </li>
                    </MotionCard>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Admissions dedicated page stepper
  return (
    <section
      id="process"
      aria-labelledby="admissions-process-heading"
      className="bg-[#FAF8F5] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <span className="h-0.5 w-7 rounded-full bg-[#B90016]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#B90016]">
                  How Families Join
                </span>
              </div>
              <h2
                id="admissions-process-heading"
                className="mt-3 font-editorial text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-[#1C1B19] sm:text-4xl"
              >
                Four calm steps from first call to hostel settling.
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#5C5852] sm:text-base">
                Every conversation is led by educators who know the classrooms
                and hostels inside out—never a rushed sales script.
              </p>
              <div className="mt-6">
                <CTAButton href="#enquiry" className="w-full sm:w-auto">
                  Start Your Enquiry
                </CTAButton>
              </div>
            </div>

            {/* Horizontal Stepper Card */}
            <div className="lg:col-span-8">
              <div className="rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs sm:p-8">
                <ol className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
                  <div
                    className="pointer-events-none absolute left-[12%] right-[12%] top-5 hidden h-px bg-[#E6E0D6] sm:block"
                    aria-hidden="true"
                  />
                  {ADMISSION_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B90016] font-heading text-sm font-bold text-white ring-4 ring-white">
                        {step.shortNumber}
                      </span>
                      <span className="mt-3 font-heading text-sm font-bold text-[#1C1B19]">
                        {step.shortTitle}
                      </span>
                      <span className="mt-1 text-xs leading-snug text-[#5C5852]">
                        {step.description}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Expanded details grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06} className="h-full">
              <MotionCard className="h-full">
                <div className="h-full rounded-xl border border-[#E6E0D6] bg-white p-5 transition-colors hover:border-[#B90016]/35 hover:shadow-xs">
                  <span className="text-xs font-semibold text-[#B90016]">
                    Step {step.number}
                  </span>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-[#1C1B19]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                    {step.expandedDetail}
                  </p>
                </div>
              </MotionCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
