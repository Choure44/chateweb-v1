"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Building2,
  ClipboardList,
  Compass,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  QUICK_ACTIONS,
  VERIFIED_GUIDE_TOPICS,
  answerVisitorQuestion,
  getGuidanceForPath,
  type GuideQueryResult,
} from "./guide-content";
import { GUIDE_EASE, panelVariants, type OwlMood } from "./guide-animations";
import { OwlCharacter } from "./OwlCharacter";

interface GuidePanelProps {
  pathname: string;
  owlMood: OwlMood;
  onClose: () => void;
  onStartTour: () => void;
  onInfoDisplayed: () => void;
}

const ACTION_ICONS = {
  "book-open": BookOpen,
  building: Building2,
  clipboard: ClipboardList,
  phone: Phone,
} as const;

export function GuidePanel({
  pathname,
  owlMood,
  onClose,
  onStartTour,
  onInfoDisplayed,
}: GuidePanelProps) {
  const guidance = getGuidanceForPath(pathname);
  const [question, setQuestion] = useState("");
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<GuideQueryResult | null>(null);

  const handleSelectTopic = (topicId: string) => {
    const topic = VERIFIED_GUIDE_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;
    setActiveTopicId(topic.id);
    setAnswerState({
      matched: true,
      title: topic.label,
      answer: topic.answer,
      linkLabel: topic.linkLabel,
      linkHref: topic.linkHref,
    });
    onInfoDisplayed();
  };

  const handleAskSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!question.trim()) return;
    setActiveTopicId(null);
    setAnswerState(answerVisitorQuestion(question));
    setQuestion("");
    onInfoDisplayed();
  };

  return (
    <motion.div
      id="chate-school-guide-panel"
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-label="Chate Residential School virtual guide"
      className="mb-3 flex max-h-[min(78vh,610px)] w-[380px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#E6E8EC] bg-white text-left shadow-xl"
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E6E8EC] bg-[#181A20] px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
            <OwlCharacter mood={owlMood} size="mini" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate font-heading text-sm font-extrabold text-white">
              Chate School Guide
            </h2>
            <p className="truncate text-[11px] text-white/70">
              Viewing: <span className="font-semibold text-[#FCEBED]">{guidance.routeLabel}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onStartTour}
            title="Start guided website tour"
            aria-label="Start guided website tour"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 text-[11px] font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/15"
          >
            <Compass className="h-3.5 w-3.5 text-[#FCEBED]" aria-hidden="true" />
            Tour
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close school guide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {/* Route-Specific Guidance Card */}
        <div className="rounded-xl border border-[#F2CFD4] bg-[#FDF4F5] p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B90016]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Page Guide · {guidance.routeLabel}
          </div>
          <h3 className="mt-1 font-heading text-sm font-extrabold text-[#15171D]">
            {guidance.headline}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#3F4552]">
            {guidance.message}
          </p>
          <Link
            href={guidance.suggestedActionHref}
            onClick={onClose}
            className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-[#B90016] transition-colors hover:text-[#8E0012] hover:underline"
          >
            {guidance.suggestedActionLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Quick Navigation Actions */}
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#6E7482]">
            Quick Actions
          </p>
          <div className="grid grid-cols-2 gap-2">
            {QUICK_ACTIONS.map((action) => {
              const Icon = ACTION_ICONS[action.icon];
              return (
                <Link
                  key={action.id}
                  href={action.href}
                  onClick={onClose}
                  className="group flex flex-col rounded-xl border border-[#E6E8EC] bg-white p-2.5 transition-all hover:border-[#F2CFD4] hover:bg-[#FDF4F5]/60"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FCEBED] text-[#B90016] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-2 font-heading text-xs font-bold text-[#15171D]">
                    {action.label}
                  </span>
                  <span className="mt-0.5 line-clamp-2 text-[10.5px] leading-snug text-[#525866]">
                    {action.shortDesc}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Verified Information Topics */}
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#6E7482]">
            Verified School Info
          </p>
          <div className="flex flex-wrap gap-1.5">
            {VERIFIED_GUIDE_TOPICS.map((topic) => {
              const isSelected = activeTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#B90016] text-white"
                      : "border border-[#E6E8EC] bg-[#F7F7F8] text-[#3F4552] hover:border-[#F2CFD4] hover:bg-[#FDF4F5] hover:text-[#B90016]"
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          {/* Animated Answer Card */}
          <AnimatePresence mode="wait">
            {answerState && (
              <motion.div
                key={answerState.title + answerState.answer.slice(0, 18)}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: GUIDE_EASE }}
                aria-live="polite"
                className="mt-3 rounded-xl border border-[#E6E8EC] bg-[#F7F7F8] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-xs font-extrabold text-[#15171D]">
                    {answerState.title}
                  </span>
                  {!answerState.matched && (
                    <span className="rounded-full bg-[#FCEBED] px-2 py-0.5 text-[10px] font-bold text-[#8E0012]">
                      Office Help
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3F4552]">
                  {answerState.answer}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <Link
                    href={answerState.linkHref}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#B90016] hover:text-[#8E0012] hover:underline"
                  >
                    {answerState.linkLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {!answerState.matched && (
                    <a
                      href={SITE_CONFIG.phones[0].href}
                      className="text-xs font-semibold text-[#15171D] hover:text-[#B90016] hover:underline"
                    >
                      Call {SITE_CONFIG.phones[0].display}
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Ask Input Bar */}
      <form
        onSubmit={handleAskSubmit}
        className="border-t border-[#E6E8EC] bg-[#F7F7F8] p-3"
      >
        <label htmlFor="school-guide-question" className="sr-only">
          Ask a question about Chate Residential School &amp; Jr. College
        </label>
        <div className="flex items-center gap-2">
          <input
            id="school-guide-question"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about classes, hostels, admissions..."
            className="min-w-0 flex-1 rounded-full border border-[#D5D8DF] bg-white px-3.5 py-2 text-xs text-[#15171D] placeholder:text-[#8A909E] focus:border-[#B90016] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send question to school guide"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#B90016] text-white transition-colors hover:bg-[#8E0012] disabled:opacity-50"
            disabled={!question.trim()}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
