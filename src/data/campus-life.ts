import { MEDIA_ASSETS, type MediaAsset } from "./media";

export const CAMPUS_LIFE_HERO = {
  breadcrumb: "Campus Life",
  eyebrow: "Residential Living · Boys & Girls",
  title: "A daily rhythm that gives students",
  titleAccent: "room to thrive.",
  subtitle: "Quiet study halls, open playgrounds, and warm warden care.",
  description:
    "When school, mentorship, outdoor play, and wholesome meals share one mobile-free campus, young learners gain hours back every day—for deeper thinking, genuine friendships, and restful sleep.",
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
    indexLabel: "01 · Residential Wings",
    title: "Supervised Hostels",
    shortSubtitle: "Separate boys & girls blocks.",
    description:
      "Clean, airy bunk dormitories looked after around the clock by attentive residential wardens.",
    icon: "building",
    highlights: [
      "Separate, secure blocks for boys and girls",
      "Personal storage lockers and sunlit ventilation",
      "Predictable wake-up and lights-out habits",
    ],
    image: MEDIA_ASSETS.chateHostelRoom,
  },
  {
    id: "sports",
    indexLabel: "02 · Physical Vitality",
    title: "Sports & Morning PT",
    shortSubtitle: "Open grounds every day.",
    description:
      "Scheduled morning fitness and afternoon field sports keep energy sharp and stress low.",
    icon: "dumbbell",
    highlights: [
      "Morning PT and yoga on the campus lawn",
      "Football, cricket, kho-kho, and track drills",
      "Screen-free outdoor recreation every afternoon",
    ],
    image: MEDIA_ASSETS.campusSportsField,
  },
  {
    id: "mentoring",
    indexLabel: "03 · Personal Care",
    title: "Faculty Mentorship",
    shortSubtitle: "Guidance beyond lectures.",
    description:
      "Subject teachers and wardens check in weekly on study pace, confidence, and emotional comfort.",
    icon: "compass",
    highlights: [
      "Desk-side academic doubt resolution",
      "Regular leadership review of personal goals",
      "Open dialogue with parents across every term",
    ],
    image: MEDIA_ASSETS.chatePersonalMentoring,
  },
  {
    id: "library",
    indexLabel: "04 · Evening Focus",
    title: "Study Wings & Library",
    shortSubtitle: "Protected quiet hours.",
    description:
      "Mobile-free study halls turn evening revision into a calm, collaborative campus habit.",
    icon: "book-open",
    highlights: [
      "Supervised quiet study blocks after dinner",
      "Reference texts supporting Classes 5 to 12",
      "Zero phone distractions during study hours",
    ],
    image: MEDIA_ASSETS.chateHostelStudy,
  },
  {
    id: "events",
    indexLabel: "05 · Community & Houses",
    title: "House Spirit & Gatherings",
    shortSubtitle: "Belonging across grades.",
    description:
      "Four student houses spark healthy debate, cultural observances, and lifelong friendships.",
    icon: "calendar",
    highlights: [
      "Inter-house quizzes, debates, and showcases",
      "Shared cultural festivals and morning assemblies",
      "Warm peer bonds from middle school to Jr. College",
    ],
    image: MEDIA_ASSETS.chateStudentCommunity,
  },
  {
    id: "healthy-living",
    indexLabel: "06 · Dining & Wellness",
    title: "Hygienic Mess & Nutrition",
    shortSubtitle: "Wholesome daily meals.",
    description:
      "Freshly prepared vegetarian meals served together in a spotless stainless-steel dining hall.",
    icon: "heart-pulse",
    highlights: [
      "Balanced vegetarian meals cooked fresh daily",
      "Clean, supervised communal dining hall",
      "On-campus first aid and proactive health care",
    ],
    image: MEDIA_ASSETS.chateDiningHall,
  },
];

export const CAMPUS_DAILY_RHYTHM = [
  {
    time: "5:00 AM – 8:00 AM",
    period: "Dawn Routine",
    title: "Wake-Up, Morning PT & Breakfast",
    detail:
      "A brisk campus start with morning exercise, yoga, freshening up, and a warm vegetarian breakfast before assembly.",
  },
  {
    time: "8:00 AM – 3:30 PM",
    period: "Academic Core",
    title: "Classes, Labs & Doubt Clearing",
    detail:
      "Concept-driven lessons across CBSE & State Board subjects, scheduled chapter tests, and lunch in the mess.",
  },
  {
    time: "4:00 PM – 6:30 PM",
    period: "Fields & Community",
    title: "Outdoor Play & Mentorship",
    detail:
      "Football, cricket, kho-kho, and house interaction on the campus ground paired with personal teacher check-ins.",
  },
  {
    time: "7:00 PM – 11:00 PM",
    period: "Quiet Hours",
    title: "Dinner, Supervised Self-Study & Rest",
    detail:
      "Wholesome dinner followed by distraction-free evening revision in the study wings and disciplined lights-out.",
  },
] as const;
