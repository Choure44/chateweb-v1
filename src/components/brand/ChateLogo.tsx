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
      className={`group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B90016] rounded-md ${className}`}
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
              ? "h-9 w-auto object-contain"
              : "h-10 w-auto object-contain sm:h-11"
          }
        />
      </span>

      {/* Hairline divider + full institutional name */}
      {!compact && (
        <>
          <span
            className={`hidden h-9 w-px sm:block ${
              isDark ? "bg-white/25" : "bg-[#D9DCE3]"
            }`}
            aria-hidden="true"
          />
          <div className="hidden flex-col leading-tight sm:flex">
            <span
              className={`font-heading text-[13.5px] font-bold tracking-[-0.01em] ${
                isDark ? "text-white" : "text-[#15171D]"
              }`}
            >
              Chate Residential
            </span>
            <span
              className={`font-heading text-[13.5px] font-bold tracking-[-0.01em] ${
                isDark ? "text-white" : "text-[#15171D]"
              }`}
            >
              School &amp; Jr. College
            </span>
            <span
              className={`mt-0.5 text-[10.5px] font-medium ${
                isDark ? "text-white/65" : "text-[#525866]"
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
