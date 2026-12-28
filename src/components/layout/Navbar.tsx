"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, ChevronDown, Menu } from "lucide-react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { ChateLogo } from "@/components/brand/ChateLogo";
import { CTAButton } from "@/components/ui/CTAButton";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { MobileMenu } from "./MobileMenu";

interface DropdownState {
  label: string;
  route: string;
  pinned: boolean;
}

export function Navbar() {
  const pathname = usePathname();
  const [dropdown, setDropdown] = useState<DropdownState | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const activeDropdown =
    dropdown && dropdown.route === pathname ? dropdown : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E8EC] bg-white/98 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <ChateLogo />

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const hasChildren = Boolean(item.children?.length);
              const isOpen = activeDropdown?.label === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setDropdown(null)}
                    className={`relative rounded-lg px-3.5 py-2 text-[14.5px] font-semibold transition-colors ${
                      isActive
                        ? "text-[#B90016]"
                        : "text-[#15171D] hover:text-[#B90016]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-[#B90016]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (
                      !activeDropdown?.pinned ||
                      activeDropdown.label === item.label
                    ) {
                      setDropdown({
                        label: item.label,
                        route: pathname,
                        pinned:
                          activeDropdown?.pinned &&
                          activeDropdown.label === item.label
                            ? true
                            : false,
                      });
                    }
                  }}
                  onMouseLeave={() => {
                    setDropdown((prev) =>
                      prev && prev.label === item.label && !prev.pinned
                        ? null
                        : prev
                    );
                  }}
                >
                  <div className="inline-flex items-center">
                    <Link
                      href={item.href}
                      onClick={() => setDropdown(null)}
                      className={`relative inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-[14.5px] font-semibold transition-colors ${
                        isActive
                          ? "text-[#B90016]"
                          : "text-[#15171D] hover:text-[#B90016]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-underline"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-[#B90016]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setDropdown((prev) => {
                          if (
                            prev &&
                            prev.route === pathname &&
                            prev.label === item.label &&
                            prev.pinned
                          ) {
                            return null;
                          }
                          return {
                            label: item.label,
                            route: pathname,
                            pinned: true,
                          };
                        });
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      aria-label={`${item.label} submenu`}
                      className={`-ml-2.5 inline-flex h-8 w-6 items-center justify-center rounded-md transition-colors ${
                        isActive || isOpen
                          ? "text-[#B90016]"
                          : "text-[#525866] hover:text-[#B90016]"
                      }`}
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        role="menu"
                        aria-label={`${item.label} options`}
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full z-50 w-72 pt-2"
                      >
                        <div className="rounded-xl border border-[#E6E8EC] bg-white p-2 shadow-lg">
                          <Link
                            href={item.href}
                            role="menuitem"
                            onClick={() => setDropdown(null)}
                            className="mb-1 block rounded-lg bg-[#FDF4F5] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#B90016] transition-colors hover:bg-[#FCEBED]"
                          >
                            Overview — {item.label}
                          </Link>
                          {item.children!.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              onClick={() => setDropdown(null)}
                              className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F7F7F8]"
                            >
                              <span className="block text-sm font-semibold text-[#15171D]">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-[#525866]">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <CTAButton
              href="/contact#book-visit"
              size="sm"
              showArrow={false}
              leadingIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
              className="hidden sm:inline-flex lg:px-5 lg:py-2.5 lg:text-sm"
            >
              Book a Visit
            </CTAButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E8EC] text-[#15171D] transition-colors hover:bg-[#F7F7F8] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle institutional reading-progress hairline */}
        <ScrollProgressBar />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
