import Link from "next/link";
import { MapPin } from "lucide-react";
import { TOP_BAR_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";

export function TopBar() {
  return (
    <div className="bg-[#B90016] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <Link
          href="/contact#location"
          className="inline-flex min-w-0 items-center gap-1.5 text-white/95 transition-colors hover:text-white"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate font-medium">
            {SITE_CONFIG.shortLocation}
          </span>
        </Link>

        <nav
          aria-label="Quick links"
          className="hidden items-center text-[11.5px] font-medium text-white/90 md:flex"
        >
          {TOP_BAR_LINKS.map((item, idx) => (
            <span key={item.href} className="inline-flex items-center">
              {idx > 0 && (
                <span className="mx-2.5 text-white/40" aria-hidden="true">
                  |
                </span>
              )}
              <Link
                href={item.href}
                className="transition-colors hover:text-white hover:underline underline-offset-4"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}
