import Link from "next/link";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { FOOTER_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { ChateLogo } from "@/components/brand/ChateLogo";

const SOCIAL_ICONS = {
  YouTube: Youtube,
  Facebook: Facebook,
  Instagram: Instagram,
  LinkedIn: Linkedin,
} as const;

export function Footer() {
  return (
    <footer className="bg-[#181A20] text-white" id="footer-social">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          {/* Brand */}
          <ChateLogo variant="dark" />

          {/* Navigation links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-y-2 text-sm text-white/85"
          >
            {FOOTER_LINKS.map((link, idx) => (
              <span key={link.href} className="inline-flex items-center">
                {idx > 0 && (
                  <span className="mx-3 text-white/25" aria-hidden="true">
                    |
                  </span>
                )}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  {link.label}
                </Link>
              </span>
            ))}
          </nav>

          {/* Social channels */}
          <div className="flex items-center gap-2.5" aria-label="Social media channels">
            {SITE_CONFIG.socialLinks.map((social) => {
              const Icon =
                SOCIAL_ICONS[social.label as keyof typeof SOCIAL_ICONS];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  title={`${social.label} (${social.note})`}
                  aria-label={`${social.label} — ${social.note}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#181A20] transition-colors hover:bg-[#FCEBED] hover:text-[#B90016]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/12 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.schoolName},{" "}
            {SITE_CONFIG.city}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
