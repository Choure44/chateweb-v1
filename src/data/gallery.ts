import { MEDIA_ASSETS, type MediaAsset } from "./media";

export type GalleryCategory =
  | "All"
  | "Campus"
  | "Hostel & Dining"
  | "Academics & Mentoring"
  | "Wellness & Community";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: MediaAsset;
  fitMode?: "cover" | "contain";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus",
  "Hostel & Dining",
  "Academics & Mentoring",
  "Wellness & Community",
];

export const CAMPUS_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "campus-aerial",
    title: "Chate Residential Campus Overview",
    caption:
      "Integrated school, junior college, hostel, and mess campus framed by lush greenery.",
    category: "Campus",
    image: MEDIA_ASSETS.chateCampusAerial,
    fitMode: "contain",
  },
  {
    id: "campus-courtyard",
    title: "Central Green Courtyard",
    caption:
      "Full aerial perspective of the open campus lawn surrounded by residential and academic wings.",
    category: "Campus",
    image: MEDIA_ASSETS.chateCampusCourtyard,
    fitMode: "contain",
  },
  {
    id: "hostel-room",
    title: "Clean Residential Dormitory",
    caption:
      "Bright, well-ventilated hostel rooms with sturdy bunk beds and individual lockers.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateHostelRoom,
    fitMode: "cover",
  },
  {
    id: "hostel-study",
    title: "Supervised Hostel Study Hours",
    caption:
      "Residential boys revising lessons quietly during dedicated evening study time.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateHostelStudy,
    fitMode: "cover",
  },
  {
    id: "dining-hall",
    title: "Campus Dining Hall",
    caption:
      "Students enjoying fresh, hygienic meals together in our clean stainless-steel dining facility.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateDiningHall,
    fitMode: "cover",
  },
  {
    id: "dining-students",
    title: "Shared Meals & Community",
    caption:
      "Disciplined meal times fostering healthy nutrition and residential camaraderie.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateDiningStudents,
    fitMode: "cover",
  },
  {
    id: "nutritious-meal",
    title: "Nutritious, Balanced Meals",
    caption:
      "Hygienically prepared, wholesome vegetarian Indian meals planned for growing learners.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateNutritiousMeal,
    fitMode: "contain",
  },
  {
    id: "regular-tests",
    title: "Regular Classroom Assessments",
    caption:
      "Scheduled tests build confidence, accuracy, and strong exam discipline across classes.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateRegularTests,
    fitMode: "cover",
  },
  {
    id: "personal-mentoring",
    title: "One-on-One Personal Mentoring",
    caption:
      "Faculty provide dedicated individual guidance and doubt resolution right at the student's desk.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chatePersonalMentoring,
    fitMode: "cover",
  },
  {
    id: "mentoring-session",
    title: "Leadership Mentoring Session",
    caption:
      "Direct academic review and motivational interaction between students and school leadership.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateMentoringSession,
    fitMode: "cover",
  },
  {
    id: "counselling-group",
    title: "Small-Group Academic Counselling",
    caption:
      "Interactive guidance sessions reviewing study plans, progress charts, and personal goals.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateCounsellingGroup,
    fitMode: "cover",
  },
  {
    id: "principal-desk",
    title: "Chate Jr. College Leadership Desk",
    caption:
      "Structured two-year science & foundational academic planning guided by clear school values.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chatePrincipalDesk,
    fitMode: "cover",
  },
  {
    id: "campus-sports",
    title: "Campus Sports & Football Ground",
    caption:
      "Daily outdoor games and team sports build stamina, teamwork, and healthy campus balance.",
    category: "Wellness & Community",
    image: MEDIA_ASSETS.campusSportsField,
    fitMode: "cover",
  },
  {
    id: "morning-yoga",
    title: "Morning Yoga on the Campus Lawn",
    caption:
      "Daily yoga enhances concentration, physical vitality, stress resilience, and self-discipline.",
    category: "Wellness & Community",
    image: MEDIA_ASSETS.chateMorningYoga,
    fitMode: "contain",
  },
  {
    id: "student-community",
    title: "Residential Student Community",
    caption:
      "Smiling students in house uniforms building lasting friendships across campus life.",
    category: "Wellness & Community",
    image: MEDIA_ASSETS.chateStudentCommunity,
    fitMode: "cover",
  },
];
