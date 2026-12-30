import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function TopBar() {
  return (
    <div className="bg-[#B90016] text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 text-xs sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/contact#location"
          className="inline-flex min-w-0 items-center gap-1.5 font-medium text-white transition-opacity hover:opacity-90"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            <span className="sm:hidden">Chhatrapati Sambhajinagar</span>
            <span className="hidden sm:inline">{SITE_CONFIG.shortLocation}</span>
          </span>
        </Link>

        {/* Direct one-tap call on mobile + phone & email on desktop */}
        <div className="flex shrink-0 items-center gap-4 text-xs font-medium text-white">
          <a
            href={SITE_CONFIG.phones[0].href}
            className="inline-flex items-center gap-1.5 transition-opacity hover:underline underline-offset-4"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.phones[0].display}</span>
          </a>
          <span className="hidden text-white/80 md:inline" aria-hidden="true">
            ·
          </span>
          <a
            href={SITE_CONFIG.email.href}
            className="hidden items-center gap-1.5 transition-opacity hover:underline underline-offset-4 md:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.email.display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
