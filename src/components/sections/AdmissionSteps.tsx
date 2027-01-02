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
        className="border-y border-[#E6E0D6] bg-[#FAF8F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
          {/* Header row */}
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#B90016]">
                  {HOME_ADMISSIONS_PREVIEW.eyebrow}
                </p>
                <h2
                  id="home-admissions-heading"
                  className="font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
                >
                  {HOME_ADMISSIONS_PREVIEW.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.78] text-[#5C5852] sm:text-base">
                  {HOME_ADMISSIONS_PREVIEW.description}
                </p>
              </div>
              <CTAButton
                href={HOME_ADMISSIONS_PREVIEW.cta.href}
                className="w-full sm:w-auto"
              >
                {HOME_ADMISSIONS_PREVIEW.cta.label}
              </CTAButton>
            </div>
          </Reveal>

          {/* Clean 4-column step grid */}
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06} className="h-full">
                <MotionCard className="h-full">
                  <li className="flex h-full flex-col rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs transition-colors hover:border-[#B90016]/35">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B90016] font-heading text-xs font-semibold text-white">
                      {step.number}
                    </span>

                    <h3 className="mt-4 font-heading text-base font-semibold text-[#1C1B19]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">
                      {step.description}
                    </p>
                  </li>
                </MotionCard>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // Admissions dedicated page stepper
  return (
    <section
      id="process"
      aria-labelledby="admissions-process-heading"
      className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24"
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
                className="mt-3 font-heading text-2xl font-semibold uppercase leading-[1.22] tracking-[0.01em] text-[#B90016] sm:text-[1.75rem] lg:text-[2rem]"
              >
                Four calm steps from first call to hostel settling.
              </h2>
              <p className="mt-3.5 text-[15px] leading-[1.8] text-[#5C5852] sm:text-base">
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
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B90016] font-heading text-sm font-semibold text-white ring-4 ring-white">
                        {step.shortNumber}
                      </span>
                      <span className="mt-3 font-heading text-sm font-semibold text-[#1C1B19]">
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
                  <h3 className="mt-1.5 font-heading text-base font-semibold text-[#1C1B19]">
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
