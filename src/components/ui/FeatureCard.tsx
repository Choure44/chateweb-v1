import type { ReactNode } from "react";
import { MotionCard } from "./MotionCard";

interface FeatureCardProps {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  description?: string;
  bulletPoints?: string[];
  badge?: string;
  tone?: "white" | "soft-pink" | "soft-gray";
  align?: "left" | "center";
  className?: string;
}

const TONE_CLASSES = {
  white:
    "bg-white border border-[#E6E8EC] shadow-xs hover:border-[#F2CFD4] hover:shadow-md",
  "soft-pink":
    "bg-[#FCEBED]/75 border border-[#F2CFD4] hover:border-[#B90016]/35",
  "soft-gray":
    "bg-[#F7F7F8] border border-[#E6E8EC] hover:border-[#F2CFD4] hover:shadow-xs",
};

export function FeatureCard({
  icon,
  eyebrow,
  title,
  subtitle,
  description,
  bulletPoints,
  badge,
  tone = "white",
  align = "left",
  className = "",
}: FeatureCardProps) {
  const isCentered = align === "center";

  return (
    <MotionCard className="h-full">
      <div
        className={`flex h-full flex-col rounded-2xl p-6 transition-all duration-200 ${
          TONE_CLASSES[tone]
        } ${isCentered ? "items-center text-center" : ""} ${className}`}
      >
        <div
          className={`flex items-start justify-between gap-3 ${
            isCentered ? "flex-col items-center" : "w-full"
          }`}
        >
          {icon && (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEBED] text-[#B90016]">
              {icon}
            </div>
          )}
          {badge && (
            <span className="inline-flex items-center rounded-full border border-[#F2CFD4] bg-[#FDF4F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#8E0012]">
              {badge}
            </span>
          )}
        </div>

        {eyebrow && (
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#B90016]">
            {eyebrow}
          </p>
        )}

        <h3 className="mt-3 font-heading text-lg font-bold text-[#15171D] sm:text-xl">
          {title}
        </h3>

        {subtitle && (
          <p className="mt-1 text-sm font-semibold text-[#B90016]">{subtitle}</p>
        )}

        {description && (
          <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
            {description}
          </p>
        )}

        {bulletPoints && bulletPoints.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-[#E6E8EC]/80 pt-4 text-left text-[13.5px] leading-snug text-[#3F4552]">
            {bulletPoints.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B90016]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </MotionCard>
  );
}
