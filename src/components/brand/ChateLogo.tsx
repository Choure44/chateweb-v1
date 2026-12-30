import Image from "next/image";
import Link from "next/link";
import { MEDIA_ASSETS } from "@/data/media";
import { SITE_CONFIG } from "@/data/site";

interface ChateLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function ChateLogo({
  variant = "light",
  compact = false,
  className = "",
}: ChateLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className={`group inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B90016] sm:gap-3 ${className}`}
      aria-label={`${SITE_CONFIG.schoolName}, ${SITE_CONFIG.city} — Home`}
    >
      {/* Official Chate Brand Logo */}
      <span className="relative flex shrink-0 items-center">
        <Image
          src={MEDIA_ASSETS.chateLogo.src}
          alt={MEDIA_ASSETS.chateLogo.alt}
          width={MEDIA_ASSETS.chateLogo.width}
          height={MEDIA_ASSETS.chateLogo.height}
          priority={!isDark}
          className={
            compact
              ? "h-8 w-auto object-contain"
              : "h-9 w-auto object-contain xl:h-10"
          }
        />
      </span>

      {/* Hairline divider + institutional name visible cleanly without truncation */}
      {!compact && (
        <>
          <span
            className={`h-8 w-px shrink-0 sm:h-9 ${
              isDark ? "bg-white/25" : "bg-[#E6E0D6]"
            }`}
            aria-hidden="true"
          />
          <div className="flex shrink-0 flex-col leading-snug">
            <span
              className={`whitespace-nowrap font-heading text-xs font-semibold tracking-[-0.01em] sm:text-[13px] ${
                isDark ? "text-white" : "text-[#1C1B19]"
              }`}
            >
              Chate Residential
            </span>
            <span
              className={`whitespace-nowrap font-heading text-xs font-semibold tracking-[-0.01em] sm:text-[13px] ${
                isDark ? "text-white" : "text-[#1C1B19]"
              }`}
            >
              School &amp; Jr. College
            </span>
            <span
              className={`hidden whitespace-nowrap text-xs font-normal sm:block ${
                isDark ? "text-white/80" : "text-[#5C5852]"
              }`}
            >
              {SITE_CONFIG.city}
            </span>
          </div>
        </>
      )}
    </Link>
  );
}
