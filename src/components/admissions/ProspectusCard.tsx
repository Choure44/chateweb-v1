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
      className="flex h-full flex-col justify-between rounded-2xl border border-[#F2CFD4] bg-[#FDF4F5] p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#F2CFD4] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#8E0012]">
            Prospectus · Placeholder
          </span>
          <h3 className="mt-3 font-heading text-xl font-extrabold text-[#15171D]">
            {PROSPECTUS_INFO.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#525866]">
            {PROSPECTUS_INFO.description}
          </p>
        </div>

        {/* Crisp institutional PDF badge matching admissions.png */}
        <div
          className="hidden h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[#B90016] text-white shadow-xs sm:flex"
          aria-hidden="true"
        >
          <FileText className="h-5 w-5" />
          <span className="mt-1 text-[10px] font-extrabold tracking-wider">
            PDF
          </span>
        </div>
      </div>

      <div className="mt-6">
        <CTAButton
          type="button"
          onClick={() => setShowNotice((prev) => !prev)}
          leadingIcon={<Download className="h-4 w-4" aria-hidden="true" />}
          showArrow={false}
          ariaLabel="Download school prospectus placeholder notice"
        >
          {PROSPECTUS_INFO.buttonLabel}
        </CTAButton>

        {showNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#F2CFD4] bg-white p-3.5 text-xs leading-relaxed text-[#3F4552]"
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
