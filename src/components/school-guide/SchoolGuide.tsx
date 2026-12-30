"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import {
  GUIDE_STORAGE_KEY,
  getGuidanceForPath,
} from "./guide-content";
import { GUIDE_SPRING, type OwlMood } from "./guide-animations";
import { OwlCharacter } from "./OwlCharacter";
import { GuideBubble } from "./GuideBubble";

// Lazy-load the assistant panel & tour dialog so they never impact initial page load
const GuidePanel = dynamic(
  () => import("./GuidePanel").then((mod) => mod.GuidePanel),
  { ssr: false }
);

const GuideOnboarding = dynamic(
  () => import("./GuideOnboarding").then((mod) => mod.GuideOnboarding),
  { ssr: false }
);

type GuideMode = "closed" | "bubble" | "tour" | "panel";

// Offer optional greeting only after 18s of passive browsing (never obscures initial hero view)
const PASSIVE_GREETING_DELAY_MS = 18000;
const INACTIVITY_SLEEP_MS = 45000;

function readOnboardingDone(): boolean {
  try {
    return window.localStorage.getItem(GUIDE_STORAGE_KEY) === "done";
  } catch {
    return false;
  }
}

function writeOnboardingDone(): void {
  try {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, "done");
  } catch {
    // Ignore storage failures in restricted browsing modes
  }
}

export function SchoolGuide() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [isReady, setIsReady] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [mode, setMode] = useState<GuideMode>("closed");
  const [mood, setMood] = useState<OwlMood>("idle");
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(true);

  const moodTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const passiveGreetingRef = useRef<number | null>(null);

  const clearMoodTimer = useCallback(() => {
    if (moodTimerRef.current !== null) {
      window.clearTimeout(moodTimerRef.current);
      moodTimerRef.current = null;
    }
  }, []);

  const clearSleepTimer = useCallback(() => {
    if (sleepTimerRef.current !== null) {
      window.clearTimeout(sleepTimerRef.current);
      sleepTimerRef.current = null;
    }
  }, []);

  const clearPassiveGreeting = useCallback(() => {
    if (passiveGreetingRef.current !== null) {
      window.clearTimeout(passiveGreetingRef.current);
      passiveGreetingRef.current = null;
    }
  }, []);

  // Mount owl cleanly after initial paint with a subtle badge (no intrusive auto-popup on load)
  useEffect(() => {
    let cancelled = false;

    const activateGuide = () => {
      if (cancelled) return;
      const done = readOnboardingDone();
      setHasSeenOnboarding(done);
      setIsReady(true);
      setMood("wave");
      moodTimerRef.current = window.setTimeout(() => {
        setMood("idle");
      }, 1800);

      // Show gentle optional greeting only after 18s for first-time visitors who haven't opened the guide
      if (!done) {
        passiveGreetingRef.current = window.setTimeout(() => {
          setMode((currentMode) =>
            currentMode === "closed" ? "bubble" : currentMode
          );
          setMood("wave");
          moodTimerRef.current = window.setTimeout(() => {
            setMood("idle");
          }, 2200);
        }, PASSIVE_GREETING_DELAY_MS);
      }
    };

    const delayId = window.setTimeout(activateGuide, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(delayId);
      clearMoodTimer();
      clearSleepTimer();
      clearPassiveGreeting();
    };
  }, [clearMoodTimer, clearSleepTimer, clearPassiveGreeting]);

  // Subtle sleeping animation after extended inactivity while guide is idle/closed
  useEffect(() => {
    clearSleepTimer();
    if (!isReady || mode !== "closed") return;

    const resetInactivityTimer = () => {
      clearSleepTimer();
      setMood((prev) => (prev === "sleeping" ? "idle" : prev));
      sleepTimerRef.current = window.setTimeout(() => {
        setMood("sleeping");
      }, INACTIVITY_SLEEP_MS);
    };

    resetInactivityTimer();

    window.addEventListener("pointerdown", resetInactivityTimer, { passive: true });
    window.addEventListener("keydown", resetInactivityTimer);
    window.addEventListener("scroll", resetInactivityTimer, { passive: true });

    return () => {
      clearSleepTimer();
      window.removeEventListener("pointerdown", resetInactivityTimer);
      window.removeEventListener("keydown", resetInactivityTimer);
      window.removeEventListener("scroll", resetInactivityTimer);
    };
  }, [isReady, mode, pathname, clearSleepTimer]);

  // Close open dialog/bubble on Escape for keyboard accessibility
  useEffect(() => {
    if (mode === "closed") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mode === "bubble" || mode === "tour") {
          writeOnboardingDone();
          setHasSeenOnboarding(true);
        }
        setMode("closed");
        setMood("idle");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode]);

  const markOnboarded = useCallback(() => {
    clearPassiveGreeting();
    writeOnboardingDone();
    setHasSeenOnboarding(true);
  }, [clearPassiveGreeting]);

  const handleOpenPanel = useCallback(() => {
    clearMoodTimer();
    markOnboarded();
    setMode("panel");
    setMood("excited");
    moodTimerRef.current = window.setTimeout(() => {
      setMood("thoughtful");
    }, 1050);
  }, [clearMoodTimer, markOnboarded]);

  const handleCloseAll = useCallback(() => {
    clearMoodTimer();
    if (mode === "bubble" || mode === "tour") {
      markOnboarded();
    }
    setMode("closed");
    setMood("idle");
  }, [clearMoodTimer, markOnboarded, mode]);

  const handleStartTour = useCallback(() => {
    clearMoodTimer();
    markOnboarded();
    setMode("tour");
    setMood("excited");
    moodTimerRef.current = window.setTimeout(() => {
      setMood("thoughtful");
    }, 950);
  }, [clearMoodTimer, markOnboarded]);

  const handleToggleOwl = () => {
    if (mode === "panel" || mode === "tour") {
      handleCloseAll();
    } else {
      handleOpenPanel();
    }
  };

  const handleInfoDisplayed = useCallback(() => {
    clearMoodTimer();
    setMood("thoughtful");
  }, [clearMoodTimer]);

  if (!isReady) {
    return null;
  }

  const routeInfo = getGuidanceForPath(pathname);
  const isExpanded = mode === "panel" || mode === "tour";

  return (
    <aside
      aria-label="Chate Residential School virtual assistant"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col items-end sm:bottom-6 sm:right-6"
    >
      {/* Floating Speech Bubble / Guided Tour / Assistant Panel */}
      <div className="pointer-events-auto">
        <AnimatePresence mode="wait">
          {mode === "bubble" && (
            <GuideBubble
              key="guide-bubble"
              onStartTour={handleStartTour}
              onDismiss={handleCloseAll}
            />
          )}

          {mode === "tour" && (
            <GuideOnboarding
              key="guide-tour"
              onComplete={handleCloseAll}
              onSkip={handleCloseAll}
              onOpenPanel={handleOpenPanel}
            />
          )}

          {mode === "panel" && (
            <GuidePanel
              key="guide-panel"
              pathname={pathname}
              owlMood={mood}
              onClose={handleCloseAll}
              onStartTour={handleStartTour}
              onInfoDisplayed={handleInfoDisplayed}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Interactive 3D-Styled Owl Trigger (or compact minimized pill) */}
      {isMinimized ? (
        <button
          type="button"
          onClick={() => {
            setIsMinimized(false);
            handleOpenPanel();
          }}
          aria-label="Restore Chate School Guide"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#CFD3DC] bg-white px-4 py-2 text-sm font-semibold text-[#15171D] shadow-sm transition-colors hover:border-[#B90016] hover:text-[#B90016]"
        >
          <MessageCircle className="h-4 w-4 text-[#B90016]" aria-hidden="true" />
          <span>Guide</span>
        </button>
      ) : (
        <motion.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0.01, y: 18, scale: 0.86 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={GUIDE_SPRING}
          className="pointer-events-auto group/guide relative"
        >
          {/* Clear minimize affordance on desktop hover/focus */}
          {mode === "closed" && (
            <button
              type="button"
              onClick={() => {
                markOnboarded();
                setIsMinimized(true);
              }}
              aria-label="Minimize Chate School Guide"
              className="absolute -right-1 top-7 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-[#E6E8EC] bg-white text-[#525866] shadow-xs transition-all hover:border-[#B90016] hover:text-[#B90016] focus-visible:opacity-100 sm:inline-flex sm:opacity-0 sm:group-hover/guide:opacity-100"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={handleToggleOwl}
            onMouseEnter={() => {
              if (mode === "closed" && (mood === "idle" || mood === "sleeping")) {
                setMood("wave");
              }
            }}
            onMouseLeave={() => {
              if (mode === "closed" && mood === "wave") {
                setMood("idle");
              }
            }}
            onFocus={() => {
              if (mood === "sleeping") {
                setMood("idle");
              }
            }}
            aria-expanded={isExpanded}
            aria-controls={mode === "panel" ? "chate-school-guide-panel" : undefined}
            aria-label={
              isExpanded
                ? "Close Chate School Guide"
                : `Open Chate School Guide (${routeInfo.routeLabel} help)`
            }
            className="group relative flex flex-col items-center rounded-full border border-[#E6E8EC] bg-white/95 p-1.5 shadow-md backdrop-blur-xs transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016] sm:rounded-xl sm:border-0 sm:bg-transparent sm:p-1 sm:shadow-none sm:backdrop-blur-none"
          >
            {/* Compact hover label pill (desktop only) */}
            {mode === "closed" && (
              <span className="pointer-events-none mb-0.5 hidden rounded-full border border-[#E6E8EC] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#15171D] shadow-xs transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex sm:opacity-0">
                {mood === "sleeping" ? "Wake Guide" : "Ask Chate Guide"}
              </span>
            )}

            {/* Mobile: compact 48px circular FAB owl; Desktop: 88px transparent 3D owl */}
            <div className="relative">
              <span className="block sm:hidden">
                <OwlCharacter mood={mood} size="mini" />
              </span>
              <span className="hidden sm:block">
                <OwlCharacter mood={mood} size="default" />
              </span>

              {/* Subtle school-red notification indicator for first-time visitors */}
              {!hasSeenOnboarding && mode === "closed" && (
                <span
                  aria-hidden="true"
                  className="absolute right-0.5 top-0.5 flex h-2.5 w-2.5 sm:right-1 sm:top-1 sm:h-3 sm:w-3"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B90016] opacity-70" />
                  <span className="relative inline-flex h-full w-full rounded-full border-2 border-white bg-[#B90016]" />
                </span>
              )}
            </div>
          </button>
        </motion.div>
      )}
    </aside>
  );
}
