export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  sourceNote: string;
}

/**
 * Centralized registry of verified Chate photography stored in /public/images.
 */
export const MEDIA_ASSETS = {
  chateLogo: {
    src: "/chateweb-v1/images/chate-logo.png",
    alt: "Chate Residential School & Jr. College official logo",
    width: 208,
    height: 110,
    sourceNote: "Provided official Chate oval brand logo",
  },
  homeHeroStudents: {
    src: "/chateweb-v1/images/home-hero-students-campus.png",
    alt: "Students of Chate Residential School & Jr. College in school uniform standing outside the campus building",
    width: 1672,
    height: 941,
    sourceNote: "Provided standalone campus & students reference photograph",
  },
  homeLandingBanner1: {
    src: "/chateweb-v1/images/home-landing-banner-1.webp",
    alt: "Chate Residential School & Jr. College — We are No. 1, now we are aiming higher with 4 new state-of-the-art floors",
    width: 1920,
    height: 694,
    sourceNote: "Provided landing home banner 1 (MAIN home scroloing   1.webp)",
  },
  homeLandingBanner2: {
    src: "/chateweb-v1/images/home-landing-banner-2.webp",
    alt: "Dream Big at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar — learn, lead and build your future with us",
    width: 1920,
    height: 694,
    sourceNote: "Provided landing home banner 2 (MAIN scrouling home 2.webp)",
  },
  homeLandingBanner3: {
    src: "/chateweb-v1/images/home-landing-banner-3.webp",
    alt: "Learn. Lead. — from the classroom to the playground, every day at Chate builds confident minds and kind hearts",
    width: 1920,
    height: 694,
    sourceNote: "Provided landing home banner 3 (main home scrloing 3.webp)",
  },
  philosophyParentMentoring: {
    src: "/chateweb-v1/images/philosophy-parent-mentoring.jpg",
    alt: "Teacher conversing warmly with a parent and student inside Chate Residential School",
    width: 397,
    height: 377,
    sourceNote: "Provided philosophy slider photo 1 (parent-teacher-student meeting)",
  },
  philosophyStudentsCampus: {
    src: "/chateweb-v1/images/philosophy-students-campus.jpg",
    alt: "Four smiling students studying books and collaborating together on the green campus lawn",
    width: 1536,
    height: 1024,
    sourceNote: "Provided philosophy slider photo 2 (students reading on campus lawn)",
  },
  academicsClassroom: {
    src: "/chateweb-v1/images/academics-classroom-study.jpg",
    alt: "Chate students writing attentively in a bright classroom with bookshelves in the background",
    width: 1137,
    height: 424,
    sourceNote: "Extracted from attached high-resolution Academics reference",
  },
  academicsFaculty: {
    src: "/chateweb-v1/images/academics-faculty-mentoring.jpg",
    alt: "Faculty member teaching and guiding seated students in a Chate classroom",
    width: 366,
    height: 184,
    sourceNote: "Extracted from attached high-resolution Academics reference",
  },
  campusBuilding: {
    src: "/chateweb-v1/images/chate-campus-building.jpg",
    alt: "Exterior facade of Chate Residential School & Jr. College campus building surrounded by greenery",
    width: 460,
    height: 162,
    sourceNote: "Extracted from attached high-resolution Academics reference",
  },
  campusSportsField: {
    src: "/chateweb-v1/images/chate-sports-football.jpg",
    alt: "Students playing football on the green campus sports ground at Chate Residential School",
    width: 1595,
    height: 986,
    sourceNote: "Provided high-resolution campus sports ground photograph",
  },
  admissionsCounselling: {
    src: "/chateweb-v1/images/admissions-counselling.jpg",
    alt: "Admission guidance conversation with a student on the Chate campus",
    width: 326,
    height: 105,
    sourceNote: "Extracted from attached Admissions reference mockup",
  },
  // Official provided Chate Residential Campus photographs
  chateCampusAerial: {
    src: "/chateweb-v1/images/chate-campus-aerial.webp",
    alt: "Aerial view of the Chate Residential Campus building, landscaped green courtyard, and academic wings",
    width: 1600,
    height: 900,
    sourceNote: "Provided official Chate campus aerial asset (CRC-1.webp)",
  },
  chateCampusCourtyard: {
    src: "/chateweb-v1/images/chate-campus-courtyard.webp",
    alt: "Full aerial perspective of Chate Residential Campus central green lawn surrounded by residential and academic blocks",
    width: 1170,
    height: 1344,
    sourceNote: "Provided official Chate campus asset (schools open full.webp)",
  },
  chateHostelRoom: {
    src: "/chateweb-v1/images/chate-hostel-room.webp",
    alt: "Clean, sunlit residential hostel dormitory room with bunk beds, crisp linens, and personal lockers",
    width: 1600,
    height: 900,
    sourceNote: "Provided official Chate hostel asset (hostel-room.webp)",
  },
  chateHostelStudy: {
    src: "/chateweb-v1/images/chate-hostel-study.webp",
    alt: "Residential students wearing Chate uniforms studying quietly inside the supervised hostel wing",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate hostel study photograph (DSC2341-scaled.webp)",
  },
  chateRegularTests: {
    src: "/chateweb-v1/images/chate-regular-tests.webp",
    alt: "Chate students attentively writing scheduled academic assessments in a spacious classroom",
    width: 1535,
    height: 1024,
    sourceNote: "Provided official Chate assessment photograph (Regular-Tests.webp)",
  },
  chatePersonalMentoring: {
    src: "/chateweb-v1/images/chate-personal-mentoring.webp",
    alt: "Chate faculty mentor providing one-on-one academic guidance to a student at her classroom desk",
    width: 1535,
    height: 1024,
    sourceNote: "Provided official Chate mentoring photograph (Personal-Mentoring.webp)",
  },
  chateMentoringSession: {
    src: "/chateweb-v1/images/chate-mentoring-session.webp",
    alt: "Academic leadership counselling and guiding residential students during a mentoring session at Chate",
    width: 1423,
    height: 1105,
    sourceNote: "Provided official Chate mentoring session photograph (menttoring-session.webp)",
  },
  chateCounsellingGroup: {
    src: "/chateweb-v1/images/chate-counselling-group.webp",
    alt: "Chate students interacting closely with faculty leadership during an academic review session",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate group counselling photograph (DSC2242-scaled.webp)",
  },
  chatePrincipalDesk: {
    src: "/chateweb-v1/images/chate-principal-desk.webp",
    alt: "Chate Jr. College of Science leadership desk with academic schedules and school values board",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate leadership photograph (DSC2243-scaled.webp)",
  },
  chateDiningHall: {
    src: "/chateweb-v1/images/chate-dining-hall.webp",
    alt: "Chate residential students dining together in the clean stainless-steel campus dining hall",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate dining hall photograph (DSC2266-scaled.webp)",
  },
  chateDiningStudents: {
    src: "/chateweb-v1/images/chate-dining-students.webp",
    alt: "Students enjoying freshly prepared meals in the hygienic residential mess at Chate",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate dining photograph (DSC2267-scaled.webp)",
  },
  chateStudentCommunity: {
    src: "/chateweb-v1/images/chate-student-community.webp",
    alt: "Residential students smiling together in Chate house uniforms on campus",
    width: 1600,
    height: 1068,
    sourceNote: "Provided official Chate student community photograph (DSC2298-scaled.webp)",
  },
  chateMorningYoga: {
    src: "/chateweb-v1/images/chate-morning-yoga.webp",
    alt: "Chate students practicing morning yoga on the green campus grounds in front of the residential campus",
    width: 1452,
    height: 1083,
    sourceNote: "Provided official Chate morning yoga highlight (Yoga.webp)",
  },
  chateNutritiousMeal: {
    src: "/chateweb-v1/images/chate-nutritious-meal.webp",
    alt: "Balanced, hygienically prepared vegetarian Indian thali served at the Chate campus mess",
    width: 1454,
    height: 1082,
    sourceNote: "Provided official Chate nutritious meal highlight (Meal.webp)",
  },
} as const satisfies Record<string, MediaAsset>;

export const DOCUMENTED_PLACEHOLDERS = {
  scienceLabs: {
    label: "Science & Computer Laboratories",
    placeholderCaption:
      "Official 360° laboratory view — awaiting panoramic capture",
  },
} as const;
