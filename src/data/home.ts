import { MEDIA_ASSETS } from "./media";

export const HOME_HERO_DATA = {
  headlineLead: "Where discipline builds",
  headlineAccent: "excellence.",
  description:
    "A residential school and junior college for boys and girls, in Chhatrapati Sambhajinagar. Explore the campus, learning environment, and admission process.",
  primaryCta: {
    label: "Book a campus visit",
    href: "/contact#book-visit",
  },
  secondaryCta: {
    label: "Take the campus tour",
    href: "/virtual-tour",
  },
  image: MEDIA_ASSETS.homeHeroStudents,
} as const;

export const HOME_QUICK_INFO = [
  {
    icon: "graduation-cap" as const,
    title: "Learning · Living · Growing",
    subtitle: "One school.",
  },
  {
    icon: "users" as const,
    title: "Classes 5 to 12.",
    subtitle: "Room to build a strong foundation and move forward.",
  },
  {
    icon: "home" as const,
    title: "Residential",
    subtitle: "For boys and girls.",
  },
] as const;

export const HOME_CAMPUS_LIFE_PREVIEW = {
  eyebrow: "Campus life",
  title: "A day with purpose.\nA place to belong.",
  description:
    "See how campus life brings learning, residential support, and time to play together.",
  cta: {
    label: "Explore campus life",
    href: "/campus-life",
  },
  cards: [
    {
      indexLabel: "01 / Residential Life",
      title: "Hostel",
      description: "Structured, supervised living for boys and girls.",
      href: "/campus-life#hostel",
      image: MEDIA_ASSETS.chateHostelRoom,
    },
    {
      indexLabel: "02 / Wellbeing",
      title: "Sports & Yoga",
      description: "Daily fitness, morning yoga, and outdoor play on campus.",
      href: "/campus-life#sports",
      image: MEDIA_ASSETS.campusSportsField,
    },
    {
      indexLabel: "03 / Guidance",
      title: "Mentoring",
      description: "One-on-one academic and discipline guidance, every week.",
      href: "/campus-life#mentoring",
      image: MEDIA_ASSETS.chatePersonalMentoring,
    },
  ],
} as const;

export const HOME_VIRTUAL_TOUR_BANNER = {
  eyebrow: "Explore before you visit",
  title: "Walk through the campus from wherever you are.",
  description:
    "Take a virtual look around Chate Residential School & Jr. College, then plan an in-person visit.",
  ctaLabel: "Start the 3D campus tour",
  ctaHref: "/virtual-tour",
  badgeLabel: "Virtual 3D Tour",
  image: MEDIA_ASSETS.chateCampusAerial,
} as const;

export const HOME_RESULTS_PREVIEW = {
  eyebrow: "Results & student stories",
  title: "Every student's progress matters.",
  description:
    "Learn about our academic standards, regular assessments, and perspectives from students, parents, and teachers.",
  cta: {
    label: "Ask about results",
    href: "/results",
  },
  image: MEDIA_ASSETS.chateStudentCommunity,
  quoteCard: {
    quote: "Hear from the people who know Chate best.",
    caption: "Student, parent, and teacher stories",
    href: "/results#stories",
  },
} as const;

export const HOME_ADMISSIONS_PREVIEW = {
  eyebrow: "Admissions",
  title: "Four steps to your campus visit.",
  description:
    "Start with a conversation. The Chate team can help you understand the grade, board, and hostel options for your child.",
  cta: {
    label: "Enquire about admission",
    href: "/admissions",
  },
} as const;
