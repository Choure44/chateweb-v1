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
        className="border-y border-[#F2CFD4]/70 bg-[#FDF4F5]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Intro Column */}
            <Reveal className="lg:col-span-4">
              <span className="text-sm font-semibold text-[#B90016]">
                {HOME_ADMISSIONS_PREVIEW.eyebrow}
              </span>
              <h2
                id="home-admissions-heading"
                className="mt-2 font-heading text-2xl font-extrabold leading-tight text-[#15171D] sm:text-3xl"
              >
                {HOME_ADMISSIONS_PREVIEW.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                {HOME_ADMISSIONS_PREVIEW.description}
              </p>
              <div className="mt-6">
                <CTAButton href={HOME_ADMISSIONS_PREVIEW.cta.href}>
                  {HOME_ADMISSIONS_PREVIEW.cta.label}
                </CTAButton>
              </div>
            </Reveal>

            {/* Right 4 Connected Step Cards with Staggered Reveals */}
            <div className="lg:col-span-8">
              <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {ADMISSION_STEPS.map((step, index) => (
                  <Reveal key={step.number} delay={index * 0.07} className="h-full">
                    <MotionCard className="h-full">
                      <li className="relative flex h-full flex-col items-center rounded-2xl border border-[#F2CFD4] bg-white px-4 pt-7 pb-5 text-center shadow-xs transition-shadow hover:shadow-md">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B90016] font-heading text-sm font-extrabold text-white shadow-xs">
                          {step.number}
                        </span>

                        <h3 className="mt-3.5 font-heading text-[15px] font-bold text-[#15171D]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#525866]">
                          {step.description}
                        </p>

                        {index < ADMISSION_STEPS.length - 1 && (
                          <span
                            className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#F2CFD4] bg-[#FDF4F5] text-[#B90016] xl:flex"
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

  // Admissions dedicated page stepper (matching admissions.png)
  return (
    <section
      id="process"
      aria-labelledby="admissions-process-heading"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="text-sm font-semibold text-[#B90016]">
                Admission Process
              </span>
              <h2
                id="admissions-process-heading"
                className="mt-2 font-heading text-2xl font-extrabold leading-tight text-[#15171D] sm:text-3xl"
              >
                Simple, personal, and transparent.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#525866] sm:text-[15px]">
                A structured four-step journey designed to help families learn
                about academics, residential facilities, and daily student life
                before enrolling.
              </p>
              <div className="mt-6">
                <CTAButton href="#enquiry">Enquire Now</CTAButton>
              </div>
            </div>

            {/* Horizontal Stepper Card matching admissions.png */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-[#E6E8EC] bg-white p-6 shadow-xs sm:p-8">
                <ol className="relative grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
                  <div
                    className="pointer-events-none absolute left-[12%] right-[12%] top-5 hidden h-px bg-[#F2CFD4] sm:block"
                    aria-hidden="true"
                  />
                  {ADMISSION_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B90016] font-heading text-sm font-extrabold text-white ring-4 ring-white">
                        {step.shortNumber}
                      </span>
                      <span className="mt-3 font-heading text-sm font-bold text-[#15171D] sm:text-[15px]">
                        {step.shortTitle}
                      </span>
                      <span className="mt-1 text-xs leading-snug text-[#525866]">
                        {step.description}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Expanded details grid with staggered reveals */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06} className="h-full">
              <MotionCard className="h-full">
                <div className="h-full rounded-2xl border border-[#E6E8EC] bg-[#F7F7F8] p-5 transition-colors hover:border-[#F2CFD4] hover:bg-white hover:shadow-xs">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B90016]">
                    Step {step.number}
                  </span>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-[#15171D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#525866] sm:text-[13px]">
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
