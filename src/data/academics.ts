import { MEDIA_ASSETS } from "./media";

export const ACADEMICS_HERO = {
  breadcrumb: "Academics",
  eyebrow: "Academics · Classes 5 to 12",
  titleLead: "Depth before speed. Clarity before",
  titleAccent: "exams.",
  description:
    "Whether a learner is stepping into Class 5 or preparing for Class 12 Science entrances, our academic structure pairs conceptual classroom rigor with calm weekly testing and unhurried personal doubt resolution.",
  ctaLabel: "Explore Learning Stages",
  ctaHref: "#pathways",
  image: MEDIA_ASSETS.chateRegularTests,
} as const;

export interface AcademicPathway {
  id: string;
  stage: string;
  classes: string;
  tagline: string;
  icon: "book-open" | "trophy" | "atom";
  description: string;
  focusPoints: string[];
}

export const ACADEMIC_PATHWAYS: AcademicPathway[] = [
  {
    id: "classes-5-7",
    stage: "Middle School",
    classes: "Classes 5 – 7",
    tagline: "Curious minds, unhurried fundamentals.",
    icon: "book-open",
    description:
      "Middle school removes academic anxiety by building crisp fluency in mathematics, science, and languages while teaching learners how to organize notes, read independently, and think clearly.",
    focusPoints: [
      "Concept-first mastery across Mathematics, Science, Languages & Social Sciences",
      "Supervised afternoon homework blocks that build self-reliance",
      "Gentle logical reasoning and Olympiad exposure without pressure",
    ],
  },
  {
    id: "classes-8-10",
    stage: "High School",
    classes: "Classes 8 – 10",
    tagline: "Analytical strength for board mastery.",
    icon: "trophy",
    description:
      "Students progress methodically through CBSE or Maharashtra State Board syllabi alongside weekly chapter tests and analytical problem solving that lay natural groundwork for higher science tracks.",
    focusPoints: [
      "Thorough CBSE and Maharashtra State Board conceptual coverage",
      "Weekly written evaluations with guided error analysis",
      "Early analytical grounding for NEET, JEE, MHT-CET, NDA & scholarships",
    ],
  },
  {
    id: "classes-11-12",
    stage: "Jr. College Science",
    classes: "Classes 11 – 12",
    tagline: "Two focused years, zero commute lost.",
    icon: "atom",
    description:
      "Junior College merges Class 11–12 Physics, Chemistry, Mathematics, and Biology boards with dedicated competitive exam mentoring inside a calm, mobile-free residential environment.",
    focusPoints: [
      "Synchronized board syllabus and national entrance test calendar",
      "On-campus subject faculty available during supervised evening self-study",
      "Direct leadership review of weekly test trajectories and revision goals",
    ],
  },
];

export const LEARNING_APPROACH = {
  eyebrow: "Mentorship & Testing Rhythm",
  title: "How ordinary weekdays turn into extraordinary readiness.",
  description:
    "Great preparation rarely comes from last-minute marathons. It comes from predictable daily study blocks, immediate feedback on doubts, and teachers who know how each student thinks.",
  checklist: [
    "Faculty who teach concepts from first principles before formulas",
    "Scheduled weekly chapter tests that normalize exam temperament",
    "Desk-side doubt resolution rather than waiting for term-end reviews",
    "Supervised mobile-free self-study hours built into every evening",
    "Honest, periodic academic briefings shared directly with parents",
  ],
  image: MEDIA_ASSETS.chatePersonalMentoring,
  secondaryImage: MEDIA_ASSETS.chatePrincipalDesk,
  supportPillars: [
    {
      title: "Protected Self-Study",
      description:
        "Daily quiet study hours ensure concepts taught in the morning are revised and practiced the very same day.",
    },
    {
      title: "Diagnostic Weekly Tests",
      description:
        "Short, regular assessments catch conceptual gaps immediately so teachers can step in before topics pile up.",
    },
    {
      title: "Candid Parent Briefings",
      description:
        "Families stay informed on attendance, test progression, and personal adjustment—not just final marksheets.",
    },
    {
      title: "Sustainable Pace",
      description:
        "Morning PT, outdoor sports, and full night rest protect mental freshness across intense academic years.",
    },
  ],
} as const;

export const ACADEMIC_HIGHLIGHTS = {
  eyebrow: "Boards & Entrance Readiness",
  title: "One roof for schooling and competitive direction.",
  description:
    "Speak with an academic coordinator to match your child’s current grade with the right board track and study calendar.",
  ctaLabel: "Discuss Grade & Board Options",
  ctaHref: "/admissions#enquiry",
  items: [
    { icon: "award" as const, label: "CBSE & State Board" },
    { icon: "users" as const, label: "Weekly Mentorship" },
    { icon: "book-open" as const, label: "Diagnostic Tests" },
    { icon: "trending-up" as const, label: "NEET · JEE · CET · NDA" },
  ],
  image: MEDIA_ASSETS.chatePrincipalDesk,
} as const;
