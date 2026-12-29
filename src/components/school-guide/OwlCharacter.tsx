"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  OWL_BODY_ANIMATIONS,
  OWL_WING_LEFT_ANIMATIONS,
  OWL_WING_RIGHT_ANIMATIONS,
  type OwlMood,
} from "./guide-animations";

interface OwlCharacterProps {
  mood?: OwlMood;
  size?: "compact" | "default" | "mini";
  className?: string;
}

const SIZE_CLASSES = {
  mini: "h-12 w-12",
  compact: "h-[74px] w-[74px]",
  default: "h-[76px] w-[76px] sm:h-[104px] sm:w-[104px]",
} as const;

/**
 * Original 3D-shaded cute cartoon scholar owl inspired by the attached character references:
 * - Soft rounded plush body, expressive ear tufts, large glossy eyes, round scholar glasses,
 *   warm golden beak, friendly articulated wings, cozy scholar hoodie with subtle Chate crimson
 *   (#B90016) accent scarf/trim & 'C' crest, and a little golden book.
 * - Uses unique scoped gradient IDs via useId() so multiple instances never collide.
 */
export function OwlCharacter({
  mood = "idle",
  size = "default",
  className = "",
}: OwlCharacterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isBlinking, setIsBlinking] = useState(false);
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");

  // Natural organic blinking timer (active whenever owl is awake)
  useEffect(() => {
    if (prefersReducedMotion || mood === "sleeping") {
      return;
    }

    let timeoutId: number;
    let closeId: number;

    const scheduleBlink = () => {
      const nextDelay = 3100 + Math.random() * 2600;
      timeoutId = window.setTimeout(() => {
        setIsBlinking(true);
        closeId = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 155);
      }, nextDelay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(closeId);
    };
  }, [mood, prefersReducedMotion]);

  const bodyAnim = OWL_BODY_ANIMATIONS[mood];
  const rightWingAnim = OWL_WING_RIGHT_ANIMATIONS[mood];
  const leftWingAnim = OWL_WING_LEFT_ANIMATIONS[mood];
  const eyesClosed = mood === "sleeping" || isBlinking;

  const ids = {
    head: `${uid}-head`,
    sweater: `${uid}-sweater`,
    crimson: `${uid}-crimson`,
    face: `${uid}-face`,
    iris: `${uid}-iris`,
    beak: `${uid}-beak`,
    book: `${uid}-book`,
    tail: `${uid}-tail`,
    shadow: `${uid}-shadow`,
  };

  return (
    <div
      className={`relative inline-flex select-none items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
      aria-hidden="true"
    >
      <svg
        width="104"
        height="106"
        viewBox="0 0 180 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible drop-shadow-[0_10px_14px_rgba(21,23,29,0.18)]"
      >
        <defs>
          <radialGradient id={ids.head} cx="42%" cy="28%" r="68%" fx="36%" fy="22%">
            <stop offset="0%" stopColor="#2A7A7B" />
            <stop offset="55%" stopColor="#175B62" />
            <stop offset="100%" stopColor="#0E3B43" />
          </radialGradient>

          <radialGradient id={ids.sweater} cx="44%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#267375" />
            <stop offset="60%" stopColor="#15535B" />
            <stop offset="100%" stopColor="#0C353D" />
          </radialGradient>

          <linearGradient id={ids.crimson} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6132B" />
            <stop offset="55%" stopColor="#B90016" />
            <stop offset="100%" stopColor="#8E0012" />
          </linearGradient>

          <radialGradient id={ids.face} cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="72%" stopColor="#F9EFE0" />
            <stop offset="100%" stopColor="#EAD8BE" />
          </radialGradient>

          <radialGradient id={ids.iris} cx="42%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#3B2418" />
            <stop offset="48%" stopColor="#1B1311" />
            <stop offset="100%" stopColor="#0A0A0D" />
          </radialGradient>

          <linearGradient id={ids.beak} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFD25A" />
            <stop offset="60%" stopColor="#F6A61F" />
            <stop offset="100%" stopColor="#D87D0A" />
          </linearGradient>

          <linearGradient id={ids.book} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFC94D" />
            <stop offset="100%" stopColor="#E19115" />
          </linearGradient>

          <linearGradient id={ids.tail} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E5CC" />
            <stop offset="100%" stopColor="#C88446" />
          </linearGradient>

          <radialGradient id={ids.shadow} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#15171D" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#15171D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ground ambient contact shadow */}
        <ellipse cx="90" cy="172" rx="44" ry="8" fill={`url(#${ids.shadow})`} />

        {/* Subtle sleeping floating Zzz indicators */}
        {mood === "sleeping" && !prefersReducedMotion && (
          <g>
            <motion.text
              x="128"
              y="34"
              fill="#B90016"
              fontSize="14"
              fontWeight="800"
              animate={{
                y: [36, 20, 12],
                x: [126, 134, 140],
                opacity: [0, 0.9, 0],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            >
              z
            </motion.text>
            <motion.text
              x="140"
              y="22"
              fill="#8E0012"
              fontSize="18"
              fontWeight="800"
              animate={{
                y: [26, 8, -2],
                x: [138, 148, 154],
                opacity: [0, 0.85, 0],
              }}
              transition={{
                duration: 2.6,
                delay: 0.9,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              Z
            </motion.text>
          </g>
        )}

        {/* Excited subtle crimson & gold sparkles */}
        {mood === "excited" && !prefersReducedMotion && (
          <g>
            <motion.path
              d="M26 36L29 28L32 36L40 39L32 42L29 50L26 42L18 39L26 36Z"
              fill="#B90016"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.15, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 0.85, ease: "easeOut" }}
            />
            <motion.path
              d="M150 28L152.5 21L155 28L162 30.5L155 33L152.5 40L150 33L143 30.5L150 28Z"
              fill="#F6A61F"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
            />
          </g>
        )}

        {/* Articulated animated character root */}
        <motion.g
          style={{ originX: "90px", originY: "152px" }}
          animate={
            prefersReducedMotion
              ? { y: 0, scaleX: 1, scaleY: 1, rotate: 0 }
              : {
                  y: bodyAnim.y,
                  scaleY: bodyAnim.scaleY,
                  scaleX: bodyAnim.scaleX,
                  rotate: bodyAnim.rotate,
                }
          }
          transition={{
            duration: bodyAnim.duration,
            repeat: bodyAnim.repeat,
            ease: "easeInOut",
          }}
        >
          {/* Fluffy warm tail peeking behind left hip */}
          <path
            d="M46 130C31 124 22 135 28 147C22 154 31 163 44 157C52 153 58 144 56 134Z"
            fill={`url(#${ids.tail})`}
          />
          <path
            d="M48 136C38 133 34 142 40 150C46 151 52 145 53 139Z"
            fill="#A9642C"
            opacity="0.45"
          />

          {/* Cute rounded golden feet */}
          <g>
            <rect
              x="58"
              y="156"
              width="26"
              height="13"
              rx="6.5"
              fill={`url(#${ids.beak})`}
            />
            <path
              d="M67 157V168M75 157V168"
              stroke="#C46E05"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
            />
            <rect
              x="96"
              y="156"
              width="26"
              height="13"
              rx="6.5"
              fill={`url(#${ids.beak})`}
            />
            <path
              d="M105 157V168M113 157V168"
              stroke="#C46E05"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>

          {/* Soft cream lower belly */}
          <ellipse cx="90" cy="147" rx="37" ry="18" fill={`url(#${ids.face})`} />

          {/* Friendly RIGHT waving wing */}
          <motion.g
            style={{ originX: "126px", originY: "112px" }}
            animate={
              prefersReducedMotion
                ? { rotate: 0 }
                : { rotate: rightWingAnim.rotate }
            }
            transition={{
              duration: rightWingAnim.duration,
              repeat: rightWingAnim.repeat,
              ease: "easeInOut",
            }}
          >
            <path
              d="M120 112C133 108 147 94 152 80C156 71 165 73 163 83C167 78 173 83 169 92C173 91 175 98 168 105C159 116 144 128 124 129Z"
              fill={`url(#${ids.head})`}
            />
            <path
              d="M132 108C142 102 150 93 154 83"
              stroke="#5EC0BD"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.45"
            />
          </motion.g>

          {/* Cozy rounded torso hoodie */}
          <path
            d="M44 106C44 86 64 78 90 78C116 78 136 86 136 106V134C136 149 118 156 90 156C62 156 44 149 44 134V106Z"
            fill={`url(#${ids.sweater})`}
          />
          <path
            d="M48 143C62 151 118 151 132 143"
            stroke="#0A2B32"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Subtle Chate Crimson (#B90016) Academic Collar / Scarf Accent */}
          <path
            d="M52 98C63 111 77 115 90 115C103 115 117 111 128 98C132 102 132 109 125 114C113 122 101 125 90 125C79 125 67 122 55 114C48 109 48 102 52 98Z"
            fill={`url(#${ids.crimson})`}
          />
          <path
            d="M60 108C71 115 109 115 120 108"
            stroke="#FCEBED"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Chate School 'C' Emblem Badge on Chest */}
          <g>
            <ellipse
              cx="92"
              cy="136"
              rx="13.5"
              ry="9"
              fill="#B90016"
              stroke="#FCEBED"
              strokeWidth="1.4"
            />
            <text
              x="92"
              y="140.5"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="800"
              fontStyle="italic"
              fontFamily="Georgia, serif"
            >
              C
            </text>
          </g>

          {/* Left Wing holding cute golden book */}
          <motion.g
            style={{ originX: "54px", originY: "110px" }}
            animate={
              prefersReducedMotion
                ? { rotate: 0 }
                : { rotate: leftWingAnim.rotate }
            }
            transition={{
              duration: leftWingAnim.duration,
              repeat: leftWingAnim.repeat,
              ease: "easeInOut",
            }}
          >
            <g transform="rotate(-14 55 129)">
              <rect
                x="45"
                y="112"
                width="24"
                height="31"
                rx="4"
                fill={`url(#${ids.book})`}
              />
              <rect x="63" y="114" width="5" height="27" rx="1.5" fill="#FFFDF6" />
              <path d="M56 143V150L59 147.5L62 150V143H56Z" fill="#B90016" />
              <path
                d="M49 116V139"
                stroke="#FFF5CC"
                strokeWidth="1.8"
                strokeLinecap="round"
                opacity="0.55"
              />
            </g>

            <path
              d="M52 104C38 110 32 125 38 137C43 146 58 144 61 135C63 130 57 125 53 123C58 119 60 110 52 104Z"
              fill={`url(#${ids.head})`}
            />
          </motion.g>

          {/* HEAD GROUP */}
          <g>
            {/* Expressive 3D feather ear tufts */}
            <path
              d="M53 42C45 28 49 17 58 24C64 29 68 35 72 39Z"
              fill={`url(#${ids.head})`}
            />
            <path
              d="M48 47C41 37 45 31 53 35"
              stroke="#175B62"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M127 42C135 28 131 17 122 24C116 29 112 35 108 39Z"
              fill={`url(#${ids.head})`}
            />
            <path
              d="M132 47C139 37 135 31 127 35"
              stroke="#175B62"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Main rounded 3D owl head */}
            <ellipse cx="90" cy="69" rx="51" ry="43" fill={`url(#${ids.head})`} />
            <ellipse
              cx="84"
              cy="37"
              rx="24"
              ry="8"
              fill="#62C7C4"
              opacity="0.22"
            />

            {/* Cream heart-shaped owl facial disc */}
            <path
              d="M90 54C82 40 50 40 48 67C46 92 70 107 90 107C110 107 134 92 132 67C130 40 98 40 90 54Z"
              fill={`url(#${ids.face})`}
            />

            {/* Rosy friendly cheeks */}
            <ellipse cx="57" cy="84" rx="7" ry="4.2" fill="#F29DA8" opacity="0.52" />
            <ellipse cx="123" cy="84" rx="7" ry="4.2" fill="#F29DA8" opacity="0.52" />

            {/* Eyes */}
            {eyesClosed ? (
              <g>
                <path
                  d="M59 71C64 77 75 77 80 71"
                  stroke="#1B1A1F"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M100 71C105 77 116 77 121 71"
                  stroke="#1B1A1F"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>
            ) : (
              <g>
                <circle cx="70" cy="71" r="14.5" fill="#FFFFFF" />
                <motion.g
                  animate={
                    mood === "thoughtful" && !prefersReducedMotion
                      ? { x: [0, 2, 2, 0], y: [0, -2, -2, 0] }
                      : { x: 0, y: 0 }
                  }
                  transition={{ duration: 3.2, repeat: Infinity }}
                >
                  <circle cx="71.5" cy="71.5" r="10.5" fill={`url(#${ids.iris})`} />
                  <circle cx="72" cy="74" r="6" fill="#703E23" opacity="0.45" />
                  <circle cx="67.5" cy="66.5" r="3.6" fill="#FFFFFF" />
                  <circle
                    cx="75.5"
                    cy="75.5"
                    r="1.7"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </motion.g>

                <circle cx="110" cy="71" r="14.5" fill="#FFFFFF" />
                <motion.g
                  animate={
                    mood === "thoughtful" && !prefersReducedMotion
                      ? { x: [0, 2, 2, 0], y: [0, -2, -2, 0] }
                      : { x: 0, y: 0 }
                  }
                  transition={{ duration: 3.2, repeat: Infinity }}
                >
                  <circle
                    cx="108.5"
                    cy="71.5"
                    r="10.5"
                    fill={`url(#${ids.iris})`}
                  />
                  <circle cx="108" cy="74" r="6" fill="#703E23" opacity="0.45" />
                  <circle cx="104.5" cy="66.5" r="3.6" fill="#FFFFFF" />
                  <circle
                    cx="112.5"
                    cy="75.5"
                    r="1.7"
                    fill="#FFFFFF"
                    opacity="0.9"
                  />
                </motion.g>

                {mood === "thoughtful" && (
                  <path
                    d="M100 52C107 49 115 50 120 53"
                    stroke="#0E3B43"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}

            {/* Round Scholar Glasses */}
            <g>
              <circle
                cx="69"
                cy="71"
                r="19"
                stroke="#181A20"
                strokeWidth="3.6"
                fill="rgba(255,255,255,0.06)"
              />
              <circle
                cx="111"
                cy="71"
                r="19"
                stroke="#181A20"
                strokeWidth="3.6"
                fill="rgba(255,255,255,0.06)"
              />
              <path
                d="M88 70C89.2 68.5 90.8 68.5 92 70"
                stroke="#181A20"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <circle cx="50" cy="69" r="2.2" fill="#B90016" />
              <circle cx="130" cy="69" r="2.2" fill="#B90016" />
              <path
                d="M57 62C60 57 65 55 70 55"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.45"
              />
              <path
                d="M99 62C102 57 107 55 112 55"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>

            {/* Cute Expressive Beak */}
            <g>
              {mood === "wave" || mood === "excited" ? (
                <>
                  <path
                    d="M83 82C85 93 95 93 97 82Z"
                    fill="#8A1C22"
                    stroke="#D87D0A"
                    strokeWidth="1.4"
                  />
                  <ellipse cx="90" cy="88.5" rx="3.5" ry="2.2" fill="#F27988" />
                  <path
                    d="M82 81C84 74 96 74 98 81C94 84 86 84 82 81Z"
                    fill={`url(#${ids.beak})`}
                  />
                </>
              ) : (
                <path
                  d="M83 79C85 73 95 73 97 79C95 87 85 87 83 79Z"
                  fill={`url(#${ids.beak})`}
                />
              )}
              <ellipse
                cx="88.5"
                cy="77.5"
                rx="2.6"
                ry="1.2"
                fill="#FFF4C2"
                opacity="0.7"
              />
            </g>
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
