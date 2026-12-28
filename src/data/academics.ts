import { MEDIA_ASSETS } from "./media";

export const ACADEMICS_HERO = {
  breadcrumb: "Academics",
  eyebrow: "Academics",
  titleLead: "Building a strong foundation for a",
  titleAccent: "brighter future.",
  description:
    "At Chate Residential School & Jr. College, we provide a structured and inspiring academic environment from Class 5 to 12, balancing conceptual clarity, discipline, and competitive preparation.",
  ctaLabel: "Explore Learning Pathways",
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
    stage: "Foundation",
    classes: "Classes 5 – 7",
    tagline: "Build strong basics.",
    icon: "book-open",
    description:
      "A nurturing middle-school program designed to establish disciplined study habits, language proficiency, and deep curiosity in mathematics and sciences.",
    focusPoints: [
      "Strong core fundamentals in Mathematics, Science, Languages & Social Studies",
      "Guided reading, structured homework hours, and neat study practices",
      "Early exposure to logical reasoning and school-level Olympiads",
    ],
  },
  {
    id: "classes-8-10",
    stage: "Competitive Foundation",
    classes: "Classes 8 – 10",
    tagline: "Explore & Excel.",
    icon: "trophy",
    description:
      "Systematic board preparation paired with analytical problem-solving so students transition smoothly into high school assessments and future entrance pathways.",
    focusPoints: [
      "Thorough syllabus mastery for CBSE and Maharashtra State Board tracks",
      "Weekly chapter-wise tests, paper-writing practice, and concept reinforcement",
      "Structured early foundation for national competitive and scholarship exams",
    ],
  },
  {
    id: "classes-11-12",
    stage: "Junior College · Science",
    classes: "Classes 11 – 12",
    tagline: "Prepare for a brighter tomorrow.",
    icon: "atom",
    description:
      "Focused residential Junior College environment integrating Class 11–12 Science board academics with disciplined competitive exam preparation.",
    focusPoints: [
      "Integrated Physics, Chemistry, Mathematics & Biology academic schedule",
      "Dedicated mentoring and test series aligned with JEE, NEET & MHT-CET preparation",
      "Distraction-free residential study hours with faculty doubt resolution",
    ],
  },
];

export const LEARNING_APPROACH = {
  eyebrow: "Our Learning Approach",
  title: "Balanced academics, character, and personal guidance.",
  description:
    "Every student learns differently. Our residential campus combines classroom instruction with supervised self-study, frequent feedback, and close one-on-one teacher mentorship.",
  checklist: [
    "Experienced and dedicated faculty",
    "Modern, concept-first teaching methods",
    "Regular assessments & structured progress tracking",
    "Personalized doubt-clearing and weekly guidance",
    "Focus on both board mastery and competitive readiness",
  ],
  image: MEDIA_ASSETS.chatePersonalMentoring,
  secondaryImage: MEDIA_ASSETS.chatePrincipalDesk,
  supportPillars: [
    {
      title: "Supervised Self-Study",
      description:
        "Dedicated daily study blocks help residential learners revise concepts and complete assignments without last-minute pressure.",
    },
    {
      title: "Weekly Assessments",
      description:
        "Regular tests identify conceptual gaps early so teachers can provide targeted remedial guidance.",
    },
    {
      title: "Parent Progress Updates",
      description:
        "Clear, periodic communication keeps families informed about academic growth, attendance, and wellbeing.",
    },
    {
      title: "Holistic Balance",
      description:
        "Morning yoga, physical fitness, and personal discipline sit alongside classroom rigor for sustainable performance.",
    },
  ],
} as const;

export const ACADEMIC_HIGHLIGHTS = {
  eyebrow: "Academic Highlights",
  title: "Designed for consistent, disciplined growth.",
  description:
    "Our residential academic framework supports learners from Class 5 through Junior College under one focused roof.",
  ctaLabel: "Enquire About Curriculum",
  ctaHref: "/admissions#enquiry",
  items: [
    { icon: "award" as const, label: "Structured Assessments" },
    { icon: "users" as const, label: "Dedicated Faculty" },
    { icon: "book-open" as const, label: "Modern Classrooms" },
    { icon: "trending-up" as const, label: "Focused Learning" },
  ],
  image: MEDIA_ASSETS.chatePrincipalDesk,
} as const;
