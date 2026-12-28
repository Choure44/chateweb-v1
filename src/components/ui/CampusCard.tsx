import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { MediaAsset } from "@/data/media";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { MotionCard } from "./MotionCard";

interface CampusCardProps {
  id?: string;
  indexLabel?: string;
  title: string;
  description: string;
  shortSubtitle?: string;
  highlights?: string[];
  href?: string;
  linkLabel?: string;
  image?: MediaAsset;
  placeholderCaption?: string;
  icon?: ReactNode;
  variant?: "home" | "facility";
}

export function CampusCard({
  id,
  indexLabel,
  title,
  description,
  shortSubtitle,
  highlights,
  href,
  linkLabel = "Know more",
  image,
  placeholderCaption,
  icon,
  variant = "home",
}: CampusCardProps) {
  if (variant === "home") {
    const inner = (
      <MotionCard className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white shadow-xs transition-all duration-200 hover:border-[#F2CFD4] hover:shadow-md">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F7F8]">
            {image ? (
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 280px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
            ) : (
              <MediaPlaceholder
                title={title}
                caption={
                  placeholderCaption ?? "Official campus photograph coming soon"
                }
                aspectClassName="h-full w-full"
              />
            )}
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            {indexLabel && (
              <span className="text-[11.5px] font-semibold text-[#B90016]">
                {indexLabel}
              </span>
            )}
            <h3 className="mt-1 font-heading text-lg font-bold text-[#15171D]">
              {title}
            </h3>
            <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#525866]">
              {description}
            </p>
            {href && (
              <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#B90016] transition-colors group-hover:text-[#8E0012]">
                {linkLabel}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            )}
          </div>
        </article>
      </MotionCard>
    );

    if (href) {
      return (
        <Link
          href={href}
          className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016]"
        >
          {inner}
        </Link>
      );
    }

    return inner;
  }

  // Dedicated Campus Life facility card with smooth image zoom & spring hover lift
  return (
    <MotionCard className="h-full">
      <article
        id={id}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white shadow-xs transition-all duration-200 hover:border-[#F2CFD4] hover:shadow-md"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F7F8]">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            />
          ) : (
            <MediaPlaceholder
              title={title}
              caption={
                placeholderCaption ?? "Official campus photograph coming soon"
              }
              aspectClassName="h-full w-full"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start gap-3.5">
            {icon && (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white transition-transform duration-200 group-hover:scale-105">
                {icon}
              </span>
            )}
            <div>
              {indexLabel && (
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B90016]">
                  {indexLabel}
                </span>
              )}
              <h3 className="font-heading text-lg font-bold text-[#15171D]">
                {title}
              </h3>
              {shortSubtitle && (
                <p className="mt-0.5 text-sm font-medium text-[#3F4552]">
                  {shortSubtitle}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#525866]">
            {description}
          </p>

          {highlights && highlights.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-[#E6E8EC] pt-3.5 text-[13px] text-[#3F4552]">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B90016]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </MotionCard>
  );
}
