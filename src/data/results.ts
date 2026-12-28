import { MEDIA_ASSETS } from "./media";

export const RESULTS_HERO = {
  breadcrumb: "Results & Stories",
  eyebrow: "Results & Student Stories",
  title: "Results & Stories",
  subtitle: "Our Students. Our Pride.",
  description:
    "Explore our commitment to transparent academic progress, board exam readiness, and perspectives from the Chate residential community.",
  ctaLabel: "View Results Overview",
  ctaHref: "#board-results",
  image: MEDIA_ASSETS.homeHeroStudents,
} as const;

export const RESULTS_PLACEHOLDER_NOTICE = {
  badge: "Official Data Placeholder",
  title: "Verified Official Results & Testimonials Pending Publication",
  description:
    "To maintain complete accuracy and integrity, Chate Residential School & Jr. College does not display unverified figures or sample testimonials as official records. Verified annual board statistics, competitive exam outcomes, and parent/student stories will be published directly by the school administration. Families may request the latest official academic summary during a campus visit or counselling call.",
} as const;

export const RESULTS_HIGHLIGHT_SLOTS = [
  {
    icon: "trophy" as const,
    placeholderValue: "TBD",
    label: "Board Exam Results",
    statusNote: "Placeholder — Official Class 10 & 12 verified pass statistics to be updated",
  },
  {
    icon: "star" as const,
    placeholderValue: "TBD",
    label: "Top Merit & Competitive Prep",
    statusNote: "Placeholder — Official NEET, JEE, MHT-CET & Olympiad highlights to be updated",
  },
  {
    icon: "users" as const,
    placeholderValue: "TBD",
    label: "Alumni & Higher Studies",
    statusNote: "Placeholder — Verified alumni placements and university pathways to be updated",
  },
] as const;

export const RESULTS_BOARD_RECORDS_PLACEHOLDER = [
  {
    category: "Class 10 Board Examinations (CBSE / State Board)",
    academicCycle: "Latest Academic Year — Official Data Pending",
    summaryStatus: "Verified distinction count and cohort averages to be published by the academic office.",
  },
  {
    category: "Class 12 Junior College Science (HSC / CBSE)",
    academicCycle: "Latest Academic Year — Official Data Pending",
    summaryStatus: "Verified stream-wise merit list and subject toppers to be published by the academic office.",
  },
  {
    category: "Competitive & Foundation Benchmarks (JEE / NEET / MHT-CET)",
    academicCycle: "Latest Academic Year — Official Data Pending",
    summaryStatus: "Verified qualifying student records and counselling outcomes available on request.",
  },
] as const;

export const COMMUNITY_STORY_SLOTS = [
  {
    id: "student-story",
    role: "Student Story",
    statusLabel: "Placeholder Entry",
    heading: "A Residential Student's Perspective",
    summary:
      "Reserved for a verified first-hand reflection from a Chate Residential School & Jr. College student covering daily study discipline, hostel life, and faculty support.",
    attribution: "Official verified student profile — to be published",
  },
  {
    id: "parent-story",
    role: "Parent Story",
    statusLabel: "Placeholder Entry",
    heading: "A Family's Experience with Chate",
    summary:
      "Reserved for a verified parent testimonial sharing their experience with residential safety, transparent communication, and their child's academic confidence.",
    attribution: "Official verified parent profile — to be published",
  },
  {
    id: "teacher-story",
    role: "Faculty Story",
    statusLabel: "Placeholder Entry",
    heading: "Mentoring Beyond the Classroom",
    summary:
      "Reserved for an official faculty perspective describing weekly mentoring, structured study schedules, and holistic student growth on campus.",
    attribution: "Official verified faculty profile — to be published",
  },
] as const;
