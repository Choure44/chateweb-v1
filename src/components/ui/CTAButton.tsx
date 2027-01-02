import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type CTAButtonVariant = "primary" | "secondary" | "outline-red" | "white";
export type CTAButtonSize = "sm" | "md" | "lg";

interface CTAButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: CTAButtonVariant;
  size?: CTAButtonSize;
  showArrow?: boolean;
  leadingIcon?: ReactNode;
  external?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<CTAButtonVariant, string> = {
  primary:
    "bg-[#B90016] text-white border border-[#B90016] hover:bg-[#8E0012] hover:border-[#8E0012] shadow-xs",
  secondary:
    "bg-white text-[#1C1B19] border border-[#E6E0D6] hover:border-[#B90016] hover:text-[#B90016] hover:bg-[#FCEBED]/60",
  "outline-red":
    "bg-white text-[#B90016] border border-[#B90016] hover:bg-[#FCEBED]",
  white:
    "bg-white text-[#1C1B19] border border-white hover:bg-[#FCEBED] hover:text-[#B90016] shadow-xs",
};

// Consolidated shared button metrics so primary/secondary CTAs share one cohesive system
const SIZE_CLASSES: Record<CTAButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-5 py-2.5 text-sm gap-2",
};

export function CTAButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  showArrow = true,
  leadingIcon,
  external = false,
  disabled = false,
  className = "",
  ariaLabel,
}: CTAButtonProps) {
  const classes = [
    "group inline-flex items-center justify-center rounded-full font-heading font-semibold transition-[transform,box-shadow,background-color,border-color,color] duration-300 ease-out hover:scale-[1.03] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(" ");

  const content = (
    <>
      {leadingIcon && <span className="shrink-0">{leadingIcon}</span>}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
            variant === "white" ? "text-[#B90016]" : ""
          }`}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    const isProtocolLink =
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("http://") ||
      href.startsWith("https://");

    if (isProtocolLink || external) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
