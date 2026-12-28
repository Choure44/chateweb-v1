import { MEDIA_ASSETS, type MediaAsset } from "./media";

export const CAMPUS_LIFE_HERO = {
  breadcrumb: "Campus Life",
  eyebrow: "Residential Experience",
  title: "Campus Life",
  subtitle: "Learn. Play. Grow.",
  description:
    "A structured, caring residential environment where students build lifelong friendships, daily discipline, physical fitness, and academic focus.",
  image: MEDIA_ASSETS.campusSportsField,
} as const;

export interface CampusFacility {
  id: string;
  indexLabel: string;
  title: string;
  shortSubtitle: string;
  description: string;
  icon: "building" | "dumbbell" | "compass" | "calendar" | "book-open" | "heart-pulse";
  highlights: string[];
  image?: MediaAsset;
  placeholderCaption?: string;
}

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: "hostel",
    indexLabel: "01 / Residential Life",
    title: "Hostel",
    shortSubtitle: "Safe & comfortable residential facilities.",
    description:
      "Separate, supervised residential hostels for boys and girls designed around safety, cleanliness, calm study spaces, and supportive warden care.",
    icon: "building",
    highlights: [
      "Separate boys and girls hostel wings",
      "Clean, airy bunk rooms with individual lockers",
      "Structured morning and evening study hours",
    ],
    image: MEDIA_ASSETS.chateHostelRoom,
  },
  {
    id: "sports",
    indexLabel: "02 / Wellbeing",
    title: "Sports & Morning Yoga",
    shortSubtitle: "Play. Fitness. Wellness.",
    description:
      "Dedicated outdoor grounds, morning yoga sessions, and daily physical training build stamina, calm focus, and teamwork after classroom hours.",
    icon: "dumbbell",
    highlights: [
      "Daily scheduled morning yoga & physical fitness",
      "Team sports, athletics & campus tournaments",
      "Balanced screen-free outdoor lifestyle",
    ],
    image: MEDIA_ASSETS.campusSportsField,
  },
  {
    id: "mentoring",
    indexLabel: "03 / Guidance",
    title: "Mentoring",
    shortSubtitle: "Personal guidance and support.",
    description:
      "Close one-on-one mentoring with subject teachers and school leadership helps every student stay confident, manage exam routines, and thrive in hostel life.",
    icon: "compass",
    highlights: [
      "One-on-one classroom & leadership check-ins",
      "Goal-setting and study-habit coaching",
      "Regular coordination with parents",
    ],
    image: MEDIA_ASSETS.chatePersonalMentoring,
  },
  {
    id: "library",
    indexLabel: "04 / Guided Study",
    title: "Library & Study Wing",
    shortSubtitle: "Focused hours for deeper learning.",
    description:
      "Quiet reading spaces and supervised hostel study hours encourage self-discipline, daily revision, and steady preparation for board and competitive exams.",
    icon: "book-open",
    highlights: [
      "Calm, distraction-free study atmosphere",
      "Supervised evening revision in residential wings",
      "Habit-building independent study routines",
    ],
    image: MEDIA_ASSETS.chateHostelStudy,
  },
  {
    id: "events",
    indexLabel: "05 / Student Community",
    title: "House Spirit & Activities",
    shortSubtitle: "Belonging, teamwork & co-curriculars.",
    description:
      "Inter-house competitions, assemblies, academic quizzes, and cultural celebrations give students joyful friendships and stage confidence.",
    icon: "calendar",
    highlights: [
      "Vibrant house-color teams & peer camaraderie",
      "Debates, exhibitions & cultural observances",
      "Supportive, family-like residential bond",
    ],
    image: MEDIA_ASSETS.chateStudentCommunity,
  },
  {
    id: "healthy-living",
    indexLabel: "06 / Care & Nutrition",
    title: "Healthy Living & Dining",
    shortSubtitle: "Nutritious food & hygienic mess.",
    description:
      "Freshly prepared, balanced vegetarian meals served in our clean stainless-steel dining hall ensure students stay healthy, energized, and cared for.",
    icon: "heart-pulse",
    highlights: [
      "Fresh, balanced daily vegetarian meals",
      "Clean, supervised campus dining hall",
      "Consistent sleep, hygiene & wellness care",
    ],
    image: MEDIA_ASSETS.chateDiningHall,
  },
];

export const CAMPUS_DAILY_RHYTHM = [
  {
    period: "Morning",
    title: "Morning Yoga, Fitness & Assembly",
    detail:
      "An energizing start on the campus lawn with morning yoga, nutritious breakfast, and school assembly.",
  },
  {
    period: "Daytime",
    title: "Focused Classrooms & Regular Tests",
    detail:
      "Structured subject periods, regular chapter assessments, and one-on-one doubt support with faculty.",
  },
  {
    period: "Afternoon",
    title: "Outdoor Sports & Mentoring",
    detail:
      "Active team play on the campus grounds paired with weekly personal mentoring and leadership check-ins.",
  },
  {
    period: "Evening",
    title: "Supervised Self-Study & Dinner",
    detail:
      "Quiet evening revision in the residential study wing, wholesome dinner in the dining hall, and timely rest.",
  },
] as const;
