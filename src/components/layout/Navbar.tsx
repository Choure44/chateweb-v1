"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";
import { MAIN_NAVIGATION } from "@/data/navigation";
import { ChateLogo } from "@/components/brand/ChateLogo";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { MobileMenu } from "./MobileMenu";

const EASE = [0.22, 1, 0.36, 1] as const;
const CLOSE_DELAY_MS = 140;

/** Small solid caret (▼) used after each primary navigation label. */
function SolidCaret({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 10 6"
      aria-hidden="true"
      className={`h-[6px] w-[8px] fill-current transition-transform duration-300 ease-out ${
        open ? "rotate-180" : ""
      }`}
    >
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

/* Display class intentionally omitted here so responsive hidden/inline-flex utilities never collide in Tailwind v4. */
const PILL_STYLE =
  "font-heading items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-white shadow-[0_6px_14px_-6px_rgba(28,27,25,0.42)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:scale-[1.05] hover:shadow-[0_10px_22px_-8px_rgba(28,27,25,0.52)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016] xl:px-5 xl:py-2.5";

interface MenuState {
  label: string;
  pinned: boolean;
}

export function Navbar() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuState, setMenuState] = useState<MenuState | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openLabel = menuState?.label ?? null;

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (label: string, pinned = false) => {
      cancelClose();
      setMenuState((prev) => ({
        label,
        pinned: pinned || (prev?.label === label && prev.pinned),
      }));
    },
    [cancelClose]
  );

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setMenuState((prev) => (prev?.pinned ? prev : null));
    }, CLOSE_DELAY_MS);
  }, [cancelClose]);

  const closeNow = useCallback(() => {
    cancelClose();
    setMenuState(null);
  }, [cancelClose]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuState(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuState(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  // Close any open panel on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuState(null);
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white shadow-[0_8px_24px_-14px_rgba(28,27,25,0.25)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:py-3.5 lg:px-8">
          <ChateLogo />

          {/* Desktop navigation — crisp Poppins uppercase labels with solid carets */}
          <nav
            ref={navRef}
            aria-label="Primary navigation"
            className="hidden items-center font-heading lg:flex"
          >
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openLabel === item.label;
              const isPinned = isOpen && Boolean(menuState?.pinned);
              const labelColor =
                isActive || isOpen
                  ? "text-[#B90016]"
                  : "text-[#1C1B19] hover:text-[#B90016]";

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (hasChildren) {
                      openMenu(item.label, false);
                    } else if (!menuState?.pinned) {
                      closeNow();
                    }
                  }}
                  onMouseLeave={hasChildren ? scheduleClose : undefined}
                  onBlur={(event) => {
                    if (
                      hasChildren &&
                      !event.currentTarget.contains(event.relatedTarget as Node)
                    ) {
                      scheduleClose();
                    }
                  }}
                >
                  <div
                    className={`flex items-center gap-1 px-1.5 py-2 transition-colors duration-200 xl:gap-1.5 xl:px-2.5 ${labelColor}`}
                  >
                    <Link
                      href={item.href}
                      onClick={closeNow}
                      aria-current={isActive ? "page" : undefined}
                      className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.05em] xl:text-[13px] xl:tracking-[0.06em]"
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          isPinned ? closeNow() : openMenu(item.label, true)
                        }
                        aria-expanded={isOpen}
                        aria-haspopup="menu"
                        aria-label={`${item.label} submenu`}
                        className="-m-1 inline-flex h-6 w-5 items-center justify-center rounded-sm"
                      >
                        <SolidCaret open={isOpen} />
                      </button>
                    )}
                  </div>

                  {/* Dropdown panel — fades and lifts in smoothly; neighbouring panels cross-fade */}
                  <AnimatePresence>
                    {hasChildren && isOpen && (
                      <motion.div
                        key={item.label}
                        role="menu"
                        aria-label={`${item.label} options`}
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        onMouseEnter={cancelClose}
                        className="absolute left-0 top-full z-50 pt-3"
                      >
                        <ul className="min-w-[17rem] overflow-hidden rounded-t-sm rounded-b-xl bg-white shadow-[0_22px_44px_-18px_rgba(28,27,25,0.3)] ring-1 ring-[#1C1B19]/[0.05]">
                          {item.children!.map((child, index) => (
                            <motion.li
                              key={child.href}
                              initial={{ opacity: 0, y: reduceMotion ? 0 : 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.24,
                                delay: reduceMotion ? 0 : 0.04 + index * 0.035,
                                ease: EASE,
                              }}
                              className="border-b border-[#E6E0D6] last:border-b-0"
                            >
                              <Link
                                href={child.href}
                                role="menuitem"
                                onClick={closeNow}
                                className="group/item flex items-center gap-2.5 whitespace-nowrap px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-[#1C1B19] transition-colors duration-200 hover:bg-[#FAF8F5] hover:text-[#B90016] focus-visible:bg-[#FAF8F5] focus-visible:text-[#B90016] focus-visible:outline-none"
                              >
                                <span
                                  className="h-px w-0 bg-[#B90016] transition-[width] duration-300 ease-out group-hover/item:w-3 group-focus-visible/item:w-3"
                                  aria-hidden="true"
                                />
                                {child.label}
                              </Link>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Pill actions + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/virtual-tour"
              className={`hidden xl:inline-flex ${PILL_STYLE} bg-[#5C5852] hover:bg-[#4A4742]`}
            >
              Virtual Tour
            </Link>
            <Link
              href="/contact#book-visit"
              className={`hidden md:inline-flex ${PILL_STYLE} bg-[#B90016] hover:bg-[#8E0012]`}
            >
              Book a Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E0D6] text-[#1C1B19] transition-colors hover:bg-[#FAF8F5] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle reading-progress hairline */}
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
