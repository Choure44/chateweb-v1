import { MEDIA_ASSETS, type MediaAsset } from "./media";

export interface TourStop {
  id: string;
  stopNumber: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  image?: MediaAsset;
  fitMode?: "cover" | "contain";
  placeholderCaption?: string;
  panoramaStatus: string;
}

export const VIRTUAL_TOUR_STOPS: TourStop[] = [
  {
    id: "main-campus-aerial",
    stopNumber: "01",
    name: "Chate Residential Campus",
    category: "Campus Overview",
    summary:
      "Aerial overview of the integrated Chate Residential Campus featuring academic wings, hostel blocks, and the landscaped central green courtyard.",
    highlights: [
      "Integrated School + Jr. College campus",
      "Gated, safe residential surroundings",
      "Open green courtyard and assembly space",
    ],
    image: MEDIA_ASSETS.chateCampusAerial,
    fitMode: "contain",
    panoramaStatus: "Official Campus View · 360° Interactive Panorama Ready",
  },
  {
    id: "regular-assessments",
    stopNumber: "02",
    name: "Classrooms & Regular Tests",
    category: "Academics",
    summary:
      "Bright, disciplined classrooms where students attend daily lessons and write scheduled regular assessments to build exam readiness.",
    highlights: [
      "Structured test schedule across Classes 5–12",
      "Spacious, well-ventilated learning halls",
      "Focused preparation for board & competitive exams",
    ],
    image: MEDIA_ASSETS.chateRegularTests,
    fitMode: "cover",
    panoramaStatus: "Official Classroom View · 360° Interactive Panorama Ready",
  },
  {
    id: "personal-mentoring",
    stopNumber: "03",
    name: "Personal One-on-One Mentoring",
    category: "Academic Support",
    summary:
      "Faculty mentors sit directly alongside students to resolve doubts, review notebooks, and tailor study plans for steady progress.",
    highlights: [
      "Individual attention from experienced faculty",
      "Weekly concept reinforcement & feedback",
      "Encouraging, approachable teacher support",
    ],
    image: MEDIA_ASSETS.chatePersonalMentoring,
    fitMode: "cover",
    panoramaStatus: "Official Mentoring View · 360° Interactive Panorama Ready",
  },
  {
    id: "leadership-guidance",
    stopNumber: "04",
    name: "Principal & Leadership Counselling",
    category: "Student Guidance",
    summary:
      "Direct mentoring sessions with school leadership keep residential students motivated, accountable, and aligned with their long-term goals.",
    highlights: [
      "Regular student interaction with leadership",
      "Structured 2-year & foundational study tracking",
      "Values-driven discipline and encouragement",
    ],
    image: MEDIA_ASSETS.chateMentoringSession,
    fitMode: "cover",
    panoramaStatus: "Official Leadership View · 360° Interactive Panorama Ready",
  },
  {
    id: "hostel-rooms",
    stopNumber: "05",
    name: "Clean Residential Hostel Rooms",
    category: "Residential Wing",
    summary:
      "Bright, neatly organized bunk dormitories with crisp linens, ventilation, natural daylight, and individual lockers for residential learners.",
    highlights: [
      "Separate supervised boys & girls wings",
      "Clean, airy dormitories with lockers",
      "24/7 warden care and disciplined schedule",
    ],
    image: MEDIA_ASSETS.chateHostelRoom,
    fitMode: "cover",
    panoramaStatus: "Official Hostel View · 360° Interactive Panorama Ready",
  },
  {
    id: "hostel-study-hours",
    stopNumber: "06",
    name: "Dormitory Self-Study Wing",
    category: "Residential Routine",
    summary:
      "Peaceful evening and morning study time inside the hostel helps students revise lessons independently in a supportive peer atmosphere.",
    highlights: [
      "Dedicated daily revision hours",
      "Calm, phone-free study environment",
      "Peer discipline and warden supervision",
    ],
    image: MEDIA_ASSETS.chateHostelStudy,
    fitMode: "cover",
    panoramaStatus: "Official Hostel Study View · 360° Interactive Panorama Ready",
  },
  {
    id: "campus-dining",
    stopNumber: "07",
    name: "Hygienic Dining Hall & Mess",
    category: "Dining & Nutrition",
    summary:
      "Students dine together in a clean stainless-steel mess hall serving freshly prepared, balanced vegetarian meals every day.",
    highlights: [
      "Nutritious, hygienically cooked daily meals",
      "Clean stainless-steel dining seating",
      "Scheduled shared meals fostering community",
    ],
    image: MEDIA_ASSETS.chateDiningHall,
    fitMode: "cover",
    panoramaStatus: "Official Dining Hall View · 360° Interactive Panorama Ready",
  },
  {
    id: "morning-yoga",
    stopNumber: "08",
    name: "Morning Yoga & Fitness Grounds",
    category: "Wellness & Sports",
    summary:
      "Daily morning yoga and outdoor fitness on the green lawn cultivate concentration, physical health, and calm mental clarity.",
    highlights: [
      "Guided daily morning yoga sessions",
      "Improves concentration & reduces exam stress",
      "Open green lawn overlooking the campus",
    ],
    image: MEDIA_ASSETS.chateMorningYoga,
    fitMode: "contain",
    panoramaStatus: "Official Wellness View · 360° Interactive Panorama Ready",
  },
];
