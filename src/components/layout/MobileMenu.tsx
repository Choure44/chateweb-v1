"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, Mail, Phone, X } from "lucide-react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { ChateLogo } from "@/components/brand/ChateLogo";
import { CTAButton } from "@/components/ui/CTAButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ isOpen, onClose, pathname }: MobileMenuProps) {
  const [expandedLabel, setExpandedLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          {/* Animated Backdrop */}
          <motion.button
            type="button"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Close navigation menu"
            className="fixed inset-0 bg-[#1C1B19]/45 backdrop-blur-[1px]"
          />

          {/* Slide-in Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6E0D6] px-4 py-3.5">
              <ChateLogo compact />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E0D6] text-[#1C1B19] transition-colors hover:bg-[#FAF8F5]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile primary navigation"
              className="flex-1 overflow-y-auto px-4 py-4"
            >
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    onClick={onClose}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em] transition-colors ${
                      pathname === "/"
                        ? "bg-[#FCEBED] text-[#B90016]"
                        : "text-[#1C1B19] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    Home
                  </Link>
                </li>

                {MAIN_NAVIGATION.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = expandedLabel === item.label;

                  return (
                    <li key={item.label} className="rounded-xl">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={`flex-1 rounded-xl px-3.5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em] transition-colors ${
                            isActive
                              ? "bg-[#FCEBED] text-[#B90016]"
                              : "text-[#1C1B19] hover:bg-[#FAF8F5]"
                          }`}
                        >
                          {item.label}
                        </Link>

                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedLabel(isExpanded ? null : item.label)
                            }
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${item.label} submenu`}
                            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5C5852] hover:bg-[#FAF8F5] hover:text-[#1C1B19]"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? "rotate-180 text-[#B90016]" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {hasChildren && isExpanded && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="mt-1 ml-3 space-y-1 overflow-hidden border-l-2 border-[#FCEBED] pl-3 pb-1"
                          >
                            {item.children!.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={onClose}
                                  className="block rounded-lg px-2.5 py-2 text-sm text-[#5C5852] transition-colors hover:bg-[#FCEBED]/60 hover:text-[#B90016]"
                                >
                                  <span className="block font-medium text-[#1C1B19]">
                                    {child.label}
                                  </span>
                                  <span className="mt-0.5 block text-xs text-[#5C5852]">
                                    {child.description}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}

                <li>
                  <Link
                    href="/virtual-tour"
                    onClick={onClose}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold uppercase tracking-[0.06em] transition-colors ${
                      pathname === "/virtual-tour"
                        ? "bg-[#FCEBED] text-[#B90016]"
                        : "text-[#1C1B19] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    Virtual Campus Tour
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-3 border-t border-[#E6E0D6] bg-[#FAF8F5] p-4">
              <CTAButton
                href="/contact#book-visit"
                onClick={onClose}
                showArrow={false}
                leadingIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                className="w-full"
              >
                Book a Visit
              </CTAButton>

              <div className="flex flex-col gap-1.5 pt-1 text-xs text-[#5C5852]">
                <a
                  href={SITE_CONFIG.phones[0].href}
                  className="inline-flex items-center gap-2 font-medium text-[#1C1B19] hover:text-[#B90016]"
                >
                  <Phone
                    className="h-3.5 w-3.5 text-[#B90016]"
                    aria-hidden="true"
                  />
                  {SITE_CONFIG.phones[0].display}
                </a>
                <a
                  href={SITE_CONFIG.email.href}
                  className="inline-flex items-center gap-2 font-medium text-[#1C1B19] hover:text-[#B90016]"
                >
                  <Mail
                    className="h-3.5 w-3.5 text-[#B90016]"
                    aria-hidden="true"
                  />
                  {SITE_CONFIG.email.display}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
