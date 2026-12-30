import { MEDIA_ASSETS } from "./media";

export const RESULTS_HERO = {
  breadcrumb: "Results & Stories",
  eyebrow: "Outcomes & Accountability",
  title: "Progress measured honestly, shared",
  titleAccent: "transparently.",
  subtitle: "Real verification matters more than inflated claims.",
  description:
    "Families deserve clarity rather than marketing slogans. Explore how we track student growth week by week—and how to review our verified board and entrance records directly with the school office.",
  ctaLabel: "See Verification Registry",
  ctaHref: "#board-results",
  image: MEDIA_ASSETS.homeHeroStudents,
} as const;

export const RESULTS_PLACEHOLDER_NOTICE = {
  badge: "Integrity First",
  title: "Official Verified Figures Published Only Upon Administration Release",
  description:
    "Chate Residential School & Jr. College intentionally does not publish placeholder pass percentages, estimated topper counts, or sample quotes as official achievements. Verified annual board statistics and approved family stories will populate this page once released by the school administration. Visiting parents may inspect official printed academic records directly at the Satara Deolai Parisar office.",
} as const;

export const RESULTS_HIGHLIGHT_SLOTS = [
  {
    icon: "trophy" as const,
    placeholderValue: "Pending Release",
    label: "Class 10 & 12 Boards",
    statusNote: "Official CBSE & HSC cohort verification awaiting publication",
  },
  {
    icon: "star" as const,
    placeholderValue: "Pending Release",
    label: "Entrance Benchmarks",
    statusNote: "Official NEET, JEE, MHT-CET & NDA summaries available at office",
  },
  {
    icon: "users" as const,
    placeholderValue: "Pending Release",
    label: "Alumni Pathways",
    statusNote: "Verified university & higher-study placements awaiting release",
  },
] as const;

export const RESULTS_BOARD_RECORDS_PLACEHOLDER = [
  {
    category: "Class 10 Board Examinations (CBSE / Maharashtra State Board)",
    academicCycle: "Verification Pending Web Release",
    summaryStatus:
      "Official distinction breakdown and cohort records are shared directly during parent consultations until online publication.",
  },
  {
    category: "Class 12 Junior College Science (HSC / CBSE)",
    academicCycle: "Verification Pending Web Release",
    summaryStatus:
      "Official stream-wise merit records and subject scores will be added once formally signed off by the academic office.",
  },
  {
    category: "Competitive Foundation & Entrances (NEET / JEE / MHT-CET / NDA)",
    academicCycle: "Verification Pending Web Release",
    summaryStatus:
      "Verified qualifying records and counselling guidance are available on request at the campus admissions desk.",
  },
] as const;

export const COMMUNITY_STORY_SLOTS = [
  {
    id: "student-story",
    role: "Student Perspective",
    statusLabel: "Verified Slot Open",
    heading: "Finding Focus Away From City Distractions",
    summary:
      "Reserved for an approved first-person reflection from a residential student describing how daily routines, outdoor games, and approachable faculty shaped their academic confidence.",
    attribution: "Official verified student profile — awaiting school release",
  },
  {
    id: "parent-story",
    role: "Parent Perspective",
    statusLabel: "Verified Slot Open",
    heading: "Why Our Family Trusted a Residential Routine",
    summary:
      "Reserved for an approved parent account sharing candid thoughts on hostel safety, dining quality, warden responsiveness, and honest academic briefings.",
    attribution: "Official verified parent profile — awaiting school release",
  },
  {
    id: "teacher-story",
    role: "Faculty Perspective",
    statusLabel: "Verified Slot Open",
    heading: "What Weekly Mentorship Unlocks in a Classroom",
    summary:
      "Reserved for a faculty reflection on sitting beside learners during evening doubt sessions and watching quiet curiosity grow into exam readiness.",
    attribution: "Official verified faculty profile — awaiting school release",
  },
] as const;
