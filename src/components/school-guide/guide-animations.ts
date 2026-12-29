import type { Transition, Variants } from "framer-motion";

export type OwlMood =
  | "idle"
  | "wave"
  | "excited"
  | "thoughtful"
  | "sleeping";

export const GUIDE_EASE = [0.22, 1, 0.36, 1] as const;

export const GUIDE_SPRING: Transition = {
  type: "spring",
  stiffness: 340,
  damping: 26,
};

export const owlEntranceVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.72 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 290,
      damping: 22,
    },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.85,
    transition: { duration: 0.2, ease: GUIDE_EASE },
  },
};

export const bubbleVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: GUIDE_EASE },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.95,
    transition: { duration: 0.18, ease: GUIDE_EASE },
  },
};

export const panelVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.26, ease: GUIDE_EASE },
  },
  exit: {
    opacity: 0,
    y: 14,
    scale: 0.96,
    transition: { duration: 0.18, ease: GUIDE_EASE },
  },
};

/**
 * Mood-driven SVG body/head/wing motion definitions used by OwlCharacter.
 * Keeps transitions smooth and gentle while respecting prefers-reduced-motion.
 */
export const OWL_BODY_ANIMATIONS: Record<
  OwlMood,
  {
    y: number[];
    scaleY: number[];
    scaleX: number[];
    rotate: number[];
    duration: number;
    repeat: number;
  }
> = {
  idle: {
    y: [0, -2.5, 0],
    scaleY: [1, 1.018, 1],
    scaleX: [1, 0.992, 1],
    rotate: [0, 0.6, 0, -0.6, 0],
    duration: 3.4,
    repeat: Infinity,
  },
  wave: {
    y: [0, -3.5, 0, -2, 0],
    scaleY: [1, 1.025, 1, 1.015, 1],
    scaleX: [1, 0.988, 1, 0.994, 1],
    rotate: [0, -2.5, 1.5, -1.5, 0],
    duration: 1.5,
    repeat: Infinity,
  },
  excited: {
    y: [0, -10, 0, -6, 0],
    scaleY: [1, 1.06, 0.95, 1.04, 1],
    scaleX: [1, 0.96, 1.04, 0.98, 1],
    rotate: [0, -4, 4, -2, 0],
    duration: 0.95,
    repeat: 1,
  },
  thoughtful: {
    y: [0, -1.5, 0],
    scaleY: [1, 1.012, 1],
    scaleX: [1, 0.995, 1],
    rotate: [0, -4.5, -3.5, -4.5],
    duration: 3.6,
    repeat: Infinity,
  },
  sleeping: {
    y: [0, 1.5, 0],
    scaleY: [1, 0.98, 1],
    scaleX: [1, 1.02, 1],
    rotate: [2, 4, 2],
    duration: 4.4,
    repeat: Infinity,
  },
};

export const OWL_WING_RIGHT_ANIMATIONS: Record<
  OwlMood,
  { rotate: number[]; duration: number; repeat: number }
> = {
  idle: { rotate: [0, 3, 0], duration: 3.4, repeat: Infinity },
  wave: { rotate: [-14, -44, -18, -42, -14], duration: 1.15, repeat: Infinity },
  excited: { rotate: [-18, -48, -12, -46, -18], duration: 0.65, repeat: 2 },
  thoughtful: { rotate: [6, 10, 6], duration: 3.6, repeat: Infinity },
  sleeping: { rotate: [10, 12, 10], duration: 4.4, repeat: Infinity },
};

export const OWL_WING_LEFT_ANIMATIONS: Record<
  OwlMood,
  { rotate: number[]; duration: number; repeat: number }
> = {
  idle: { rotate: [0, -2, 0], duration: 3.4, repeat: Infinity },
  wave: { rotate: [0, -4, 0], duration: 1.5, repeat: Infinity },
  excited: { rotate: [0, 14, -4, 12, 0], duration: 0.65, repeat: 2 },
  thoughtful: { rotate: [-6, -9, -6], duration: 3.6, repeat: Infinity },
  sleeping: { rotate: [-4, -2, -4], duration: 4.4, repeat: Infinity },
};
