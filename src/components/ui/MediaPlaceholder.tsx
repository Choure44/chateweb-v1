import { Camera } from "lucide-react";
import type { ReactNode } from "react";

interface MediaPlaceholderProps {
  title: string;
  caption: string;
  aspectClassName?: string;
  icon?: ReactNode;
  dark?: boolean;
  className?: string;
}

export function MediaPlaceholder({
  title,
  caption,
  aspectClassName = "aspect-[16/10]",
  icon,
  dark = false,
  className = "",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden text-center ${aspectClassName} ${
        dark
          ? "bg-[#22252E] text-white border border-white/10"
          : "bg-[#F7F7F8] text-[#15171D] border-b border-[#E6E8EC]"
      } ${className}`}
      role="img"
      aria-label={`${title} — ${caption}`}
    >
      {/* Subtle architectural dot pattern */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          dark ? "placeholder-grid-dark opacity-45" : "placeholder-grid-light opacity-50"
        }`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-w-[260px] flex-col items-center px-4 py-4">
        <div
          className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-full ${
            dark
              ? "bg-white/10 text-[#FCEBED]"
              : "bg-[#FCEBED] text-[#B90016]"
          }`}
        >
          {icon ?? <Camera className="h-4 w-4" aria-hidden="true" />}
        </div>
        <span
          className={`text-xs font-semibold uppercase tracking-wider ${
            dark ? "text-white/90" : "text-[#15171D]"
          }`}
        >
          {title}
        </span>
        <span
          className={`mt-1 text-[11px] leading-snug ${
            dark ? "text-white/65" : "text-[#525866]"
          }`}
        >
          {caption}
        </span>
      </div>
    </div>
  );
}
