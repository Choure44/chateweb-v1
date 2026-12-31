"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}

const DIRECTION_OFFSETS = {
  up: { x: 0, y: 26 },
  left: { x: 24, y: 0 },
  right: { x: -24, y: 0 },
  none: { x: 0, y: 0 },
} as const;

/**
 * Progressive-enhancement scroll reveal:
 * - Always renders visible in SSR HTML and for above-the-fold content on direct load.
 * - Elements starting below the initial viewport smoothly enter on scroll with
 *   a guaranteed IntersectionObserver trigger.
 */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"idle" | "hidden" | "shown">("idle");

  useEffect(() => {
    if (prefersReducedMotion) return;
    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight - 20) {
      return;
    }

    let revealed = false;
    const revealNow = () => {
      if (revealed) return;
      revealed = true;
      setPhase("shown");
    };

    const rafId = window.requestAnimationFrame(() => {
      setPhase("hidden");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          revealNow();
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "100px 0px" }
    );
    observer.observe(node);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  const offset = DIRECTION_OFFSETS[direction];
  const isHidden = !prefersReducedMotion && phase === "hidden";

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        isHidden
          ? { opacity: 0, x: offset.x, y: offset.y }
          : { opacity: 1, x: 0, y: 0 }
      }
      transition={
        prefersReducedMotion || phase !== "shown"
          ? { duration: 0 }
          : { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
