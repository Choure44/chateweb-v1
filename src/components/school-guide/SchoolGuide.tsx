"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  GUIDE_STORAGE_KEY,
  getGuidanceForPath,
} from "./guide-content";
import { owlEntranceVariants, type OwlMood } from "./guide-animations";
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
  const [isReady, setIsReady] = useState(false);
  const [mode, setMode] = useState<GuideMode>("closed");
  const [mood, setMood] = useState<OwlMood>("idle");
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(true);

  const moodTimerRef = useRef<number | null>(null);
  const sleepTimerRef = useRef<number | null>(null);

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

  // Defer guide appearance until after the main website content has loaded
  useEffect(() => {
    let cancelled = false;
    let delayId: number | null = null;

    const activateGuide = () => {
      if (cancelled) return;
      const done = readOnboardingDone();
      setHasSeenOnboarding(done);
      setIsReady(true);

      if (!done) {
        setMode("bubble");
        setMood("wave");
        moodTimerRef.current = window.setTimeout(() => {
          setMood("idle");
        }, 2600);
      } else {
        setMood("wave");
        moodTimerRef.current = window.setTimeout(() => {
          setMood("idle");
        }, 1600);
      }
    };

    const scheduleAfterPaint = () => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(
          () => {
            delayId = window.setTimeout(activateGuide, 550);
          },
          { timeout: 1100 }
        );
      } else {
        delayId = window.setTimeout(activateGuide, 850);
      }
    };

    if (document.readyState === "complete") {
      scheduleAfterPaint();
    } else {
      window.addEventListener("load", scheduleAfterPaint, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleAfterPaint);
      if (delayId !== null) window.clearTimeout(delayId);
      clearMoodTimer();
      clearSleepTimer();
    };
  }, [clearMoodTimer, clearSleepTimer]);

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
    writeOnboardingDone();
    setHasSeenOnboarding(true);
  }, []);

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
      className="pointer-events-none fixed bottom-3.5 right-3.5 z-50 flex flex-col items-end sm:bottom-5 sm:right-5"
    >
      {/* Floating Speech Bubble / Guided Tour / Assistant Panel */}
      <div className="pointer-events-auto">
        <AnimatePresence mode="wait">
          {mode === "bubble" && (
            <GuideBubble
              key="guide-bubble"
              onStartTour={handleStartTour}
              onOpenGuide={handleOpenPanel}
              onSkip={handleCloseAll}
              onClose={handleCloseAll}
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

      {/* Interactive 3D-Styled Owl Trigger */}
      <motion.div
        variants={owlEntranceVariants}
        initial="hidden"
        animate="visible"
        className="pointer-events-auto relative"
      >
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
          className="group relative flex flex-col items-center rounded-2xl p-1 transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B90016]"
        >
          {/* Compact hover label pill */}
          {mode === "closed" && (
            <span className="pointer-events-none mb-0.5 hidden rounded-full border border-[#E6E8EC] bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#15171D] shadow-xs transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex sm:opacity-0">
              {mood === "sleeping" ? "Wake Guide" : "Ask Chate Guide"}
            </span>
          )}

          {/* Owl Character (76px mobile, 104px desktop — transparent background) */}
          <div className="relative">
            <OwlCharacter mood={mood} size="default" />

            {/* Subtle school-red status dot when unopened for first-time visitor */}
            {!hasSeenOnboarding && mode === "closed" && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-1.5 flex h-3 w-3"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B90016] opacity-70" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#B90016]" />
              </span>
            )}
          </div>
        </button>
      </motion.div>
    </aside>
  );
}
