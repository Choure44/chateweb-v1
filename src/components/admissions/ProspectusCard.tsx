"use client";

import { useState } from "react";
import { Download, FileText, Info } from "lucide-react";
import { PROSPECTUS_INFO } from "@/data/admissions";
import { CTAButton } from "@/components/ui/CTAButton";

export function ProspectusCard() {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <div
      id="prospectus"
      className="flex h-full flex-col justify-between rounded-xl border border-[#E6E0D6] bg-[#FAF8F5] p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#E6E0D6] bg-white px-3 py-0.5 text-xs font-semibold text-[#5C5852]">
            Information Booklet
          </span>
          <h3 className="mt-3 font-editorial text-2xl font-medium text-[#1C1B19]">
            {PROSPECTUS_INFO.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
            {PROSPECTUS_INFO.description}
          </p>
        </div>

        <div
          className="hidden h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#B90016] text-white shadow-xs sm:flex"
          aria-hidden="true"
        >
          <FileText className="h-5 w-5" />
          <span className="mt-1 text-xs font-bold tracking-wide">PDF</span>
        </div>
      </div>

      <div className="mt-6">
        <CTAButton
          type="button"
          onClick={() => setShowNotice((prev) => !prev)}
          leadingIcon={<Download className="h-4 w-4" aria-hidden="true" />}
          showArrow={false}
          ariaLabel="Request official school prospectus details"
          className="w-full sm:w-auto"
        >
          {PROSPECTUS_INFO.buttonLabel}
        </CTAButton>

        {showNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#E6E0D6] bg-white p-4 text-xs leading-relaxed text-[#5C5852]"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#B90016]"
              aria-hidden="true"
            />
            <div>
              <p>{PROSPECTUS_INFO.statusNotice}</p>
              <a
                href="#enquiry"
                className="mt-1.5 inline-block font-semibold text-[#B90016] hover:underline"
              >
                Request prospectus via enquiry form →
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
