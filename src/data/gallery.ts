import { MEDIA_ASSETS, type MediaAsset } from "./media";

export type GalleryCategory =
  | "All"
  | "Campus"
  | "Hostel & Dining"
  | "Academics & Mentoring"
  | "Sports & Community";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: MediaAsset;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Campus",
  "Hostel & Dining",
  "Academics & Mentoring",
  "Sports & Community",
];

/**
 * Curated exclusively from unedited, authentic campus photographs (no promotional
 * graphics with baked-in marketing text or third-party icon overlays).
 */
export const CAMPUS_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "campus-building",
    title: "Chate Campus Exterior",
    caption:
      "Main institutional facade of Chate Residential School & Jr. College framed by greenery.",
    category: "Campus",
    image: MEDIA_ASSETS.campusBuilding,
  },
  {
    id: "hostel-room",
    title: "Clean Residential Dormitory",
    caption:
      "Bright, well-ventilated hostel rooms with sturdy bunk beds and individual lockers.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateHostelRoom,
  },
  {
    id: "hostel-study",
    title: "Supervised Hostel Study Hours",
    caption:
      "Residential students revising lessons quietly during dedicated evening study time.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateHostelStudy,
  },
  {
    id: "dining-hall",
    title: "Campus Dining Hall",
    caption:
      "Students enjoying fresh, hygienic meals together in our stainless-steel dining facility.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateDiningHall,
  },
  {
    id: "dining-students",
    title: "Shared Meals & Community",
    caption:
      "Disciplined meal times fostering healthy nutrition and residential camaraderie.",
    category: "Hostel & Dining",
    image: MEDIA_ASSETS.chateDiningStudents,
  },
  {
    id: "regular-tests",
    title: "Regular Classroom Assessments",
    caption:
      "Scheduled tests build confidence, accuracy, and strong exam discipline across classes.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateRegularTests,
  },
  {
    id: "personal-mentoring",
    title: "One-on-One Personal Mentoring",
    caption:
      "Faculty provide dedicated individual guidance and doubt resolution right at the student's desk.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chatePersonalMentoring,
  },
  {
    id: "mentoring-session",
    title: "Leadership Mentoring Session",
    caption:
      "Direct academic review and motivational interaction between students and school leadership.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateMentoringSession,
  },
  {
    id: "counselling-group",
    title: "Small-Group Academic Counselling",
    caption:
      "Interactive guidance sessions reviewing study plans, progress charts, and personal goals.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chateCounsellingGroup,
  },
  {
    id: "principal-desk",
    title: "Chate Jr. College Leadership Desk",
    caption:
      "Structured two-year science and foundational academic planning guided by clear school values.",
    category: "Academics & Mentoring",
    image: MEDIA_ASSETS.chatePrincipalDesk,
  },
  {
    id: "campus-sports",
    title: "Campus Sports & Football Ground",
    caption:
      "Daily outdoor games and team sports build stamina, teamwork, and healthy campus balance.",
    category: "Sports & Community",
    image: MEDIA_ASSETS.campusSportsField,
  },
  {
    id: "student-community",
    title: "Residential Student Community",
    caption:
      "Smiling students in house uniforms building lasting friendships across campus life.",
    category: "Sports & Community",
    image: MEDIA_ASSETS.chateStudentCommunity,
  },
];
