import { SITE_CONFIG } from "@/data/site";

export interface QuickActionItem {
  id: string;
  label: string;
  shortDesc: string;
  href: string;
  icon: "book-open" | "building" | "clipboard" | "phone";
}

export interface RouteGuidance {
  routeLabel: string;
  headline: string;
  message: string;
  suggestedActionLabel: string;
  suggestedActionHref: string;
}

export interface GuideTopic {
  id: string;
  label: string;
  question: string;
  answer: string;
  keywords: string[];
  linkLabel: string;
  linkHref: string;
}

export interface OnboardingStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  highlight: string;
  href: string;
  ctaLabel: string;
}

export const GUIDE_GREETING =
  "Hi! I'm Chate's little guide. Would you like me to show you around?";

export const GUIDE_STORAGE_KEY = "chate_school_guide_onboarding_v1";

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "academics",
    label: "Explore Academics",
    shortDesc: "Classes 5–12 pathways & learning approach",
    href: "/academics",
    icon: "book-open",
  },
  {
    id: "campus-life",
    label: "Discover Campus Life",
    shortDesc: "Hostels, sports, yoga, mentoring & dining",
    href: "/campus-life",
    icon: "building",
  },
  {
    id: "admissions",
    label: "Admission Information",
    shortDesc: "Four-step process, guidelines & enquiry",
    href: "/admissions",
    icon: "clipboard",
  },
  {
    id: "contact",
    label: "Contact the School",
    shortDesc: "Book a campus visit, phone & location",
    href: "/contact#book-visit",
    icon: "phone",
  },
];

export const ROUTE_GUIDANCE: Record<string, RouteGuidance> = {
  "/": {
    routeLabel: "Home",
    headline: "Welcome to Chate Residential School & Jr. College",
    message:
      "You're on the homepage! From here you can explore our Classes 5–12 residential campus, take the virtual tour, or book an in-person family visit in Chhatrapati Sambhajinagar.",
    suggestedActionLabel: "Take the Virtual Tour",
    suggestedActionHref: "/virtual-tour",
  },
  "/academics": {
    routeLabel: "Academics",
    headline: "Classes 5–12 Structured Pathways",
    message:
      "Explore Foundation (Classes 5–7), Competitive Foundation (Classes 8–10), and Junior College Science (Classes 11–12), supported by regular tests and personal faculty mentoring.",
    suggestedActionLabel: "Enquire About Academics",
    suggestedActionHref: "/admissions#enquiry",
  },
  "/campus-life": {
    routeLabel: "Campus Life",
    headline: "Residential Living, Sports & Dining",
    message:
      "See how daily discipline blends separate boys & girls hostels, morning yoga, outdoor football, one-on-one mentoring, hygienic campus dining, and our 15-photo campus gallery.",
    suggestedActionLabel: "Jump to Photo Gallery",
    suggestedActionHref: "/campus-life#gallery",
  },
  "/results": {
    routeLabel: "Results & Stories",
    headline: "Transparent Academic Records",
    message:
      "We clearly mark official board results and testimonial slots that are awaiting formal publication. You can request the latest verified academic summary directly from our school office.",
    suggestedActionLabel: "Request Official Records",
    suggestedActionHref: "/contact#book-visit",
  },
  "/admissions": {
    routeLabel: "Admissions",
    headline: "Four Simple Steps to Enrol",
    message:
      "Our admissions flow is designed to be welcoming: Enquire, Talk with our counsellor about grade and hostel options, Visit the campus in person, and Complete admission.",
    suggestedActionLabel: "Go to Enquiry Form",
    suggestedActionHref: "/admissions#enquiry",
  },
  "/contact": {
    routeLabel: "Contact",
    headline: "Plan Your Campus Visit",
    message: `Reach our campus office at ${SITE_CONFIG.shortLocation}, call ${SITE_CONFIG.phones[0].display}, or submit the validated enquiry form to schedule a visit.`,
    suggestedActionLabel: "See Four Admission Steps",
    suggestedActionHref: "/admissions#process",
  },
  "/virtual-tour": {
    routeLabel: "Virtual Tour",
    headline: "Interactive 8-Stop Campus Walkthrough",
    message:
      "Use the Campus Locations panel or your Left/Right arrow keys to preview the aerial campus, classrooms, personal mentoring, hostel rooms, dining hall, and morning yoga grounds.",
    suggestedActionLabel: "Book an In-Person Visit",
    suggestedActionHref: "/contact#book-visit",
  },
};

export function getGuidanceForPath(pathname: string): RouteGuidance {
  if (ROUTE_GUIDANCE[pathname]) {
    return ROUTE_GUIDANCE[pathname];
  }
  const matchedKey = Object.keys(ROUTE_GUIDANCE).find(
    (key) => key !== "/" && pathname.startsWith(key)
  );
  return matchedKey ? ROUTE_GUIDANCE[matchedKey] : ROUTE_GUIDANCE["/"];
}

export const ONBOARDING_TOUR_STEPS: OnboardingStep[] = [
  {
    id: "tour-academics",
    stepNumber: 1,
    title: "Structured Academics (Classes 5 to 12)",
    description:
      "Chate offers progressive learning pathways: Foundation (Classes 5–7), Competitive Foundation (Classes 8–10), and Junior College Science (Classes 11–12), with regular assessments and personal teacher mentoring.",
    highlight: "CBSE & Maharashtra State Board guidance + competitive readiness",
    href: "/academics",
    ctaLabel: "View Academics",
  },
  {
    id: "tour-campus",
    stepNumber: 2,
    title: "Supervised Residential Campus Life",
    description:
      "Separate supervised hostels for boys and girls combine clean bunk rooms, quiet evening study hours, hygienic daily vegetarian meals, morning yoga, and outdoor sports on the campus grounds.",
    highlight: "Learning, living, and growing together under one roof",
    href: "/campus-life",
    ctaLabel: "Explore Campus Life",
  },
  {
    id: "tour-admissions",
    stepNumber: 3,
    title: "Four-Step Admission Process",
    description:
      "Start with a conversation: (1) Enquire with our admissions desk, (2) Talk through grade, board, and hostel options, (3) Visit the Satara Deolai Parisar campus in person, and (4) Complete admission.",
    highlight: "Clear, family-friendly guidance from enquiry to enrolment",
    href: "/admissions",
    ctaLabel: "See Admissions",
  },
  {
    id: "tour-visit",
    stepNumber: 4,
    title: "Virtual Tour & Campus Visit",
    description: `Preview 8 campus locations online anytime, or visit us at ${SITE_CONFIG.shortLocation}. Our office is open ${SITE_CONFIG.visitingHours}.`,
    highlight: `Call ${SITE_CONFIG.phones[0].display} or book online`,
    href: "/virtual-tour",
    ctaLabel: "Open Virtual Tour",
  },
];

export const VERIFIED_GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "topic-classes",
    label: "Classes & Boards",
    question: "Which classes and academic programs are offered?",
    answer:
      "Chate Residential School & Jr. College serves students from Classes 5 to 12: Foundation (Classes 5–7), Competitive Foundation (Classes 8–10), and Junior College Science (Classes 11–12). Our counsellors guide families across CBSE and Maharashtra State Board tracks along with structured preparation for JEE, NEET, MHT-CET, and Olympiads.",
    keywords: [
      "class",
      "classes",
      "grade",
      "5",
      "12",
      "board",
      "cbse",
      "state",
      "science",
      "academics",
      "curriculum",
      "neet",
      "jee",
      "cet",
      "junior college",
      "study",
      "subject",
    ],
    linkLabel: "Explore Academics",
    linkHref: "/academics#pathways",
  },
  {
    id: "topic-hostel",
    label: "Hostel & Dining",
    question: "How do the residential hostels and dining facilities work?",
    answer:
      "The campus provides separate, supervised residential hostel wings for boys and girls with clean bunk rooms, personal lockers, and structured morning and evening study hours. Fresh, balanced vegetarian meals are served daily in our hygienic stainless-steel campus dining hall.",
    keywords: [
      "hostel",
      "residential",
      "boarding",
      "dorm",
      "room",
      "boys",
      "girls",
      "food",
      "meal",
      "meals",
      "mess",
      "dining",
      "warden",
      "stay",
    ],
    linkLabel: "See Hostel & Dining",
    linkHref: "/campus-life#hostel",
  },
  {
    id: "topic-admissions",
    label: "Admission Steps",
    question: "How do I apply for admission?",
    answer:
      "Admissions follow four simple steps: 1) Enquire online or by phone, 2) Talk with a counsellor about grade, board, and hostel options, 3) Visit the campus to inspect classrooms and hostels, and 4) Complete admission with document submission (previous report card, transfer/leaving certificate, birth certificate, and photos).",
    keywords: [
      "admission",
      "admissions",
      "apply",
      "enrol",
      "enroll",
      "process",
      "step",
      "steps",
      "document",
      "documents",
      "prospectus",
      "eligibility",
      "join",
    ],
    linkLabel: "View Admission Process",
    linkHref: "/admissions#process",
  },
  {
    id: "topic-sports",
    label: "Sports, Yoga & Mentoring",
    question: "What co-curriculars and student mentoring are available?",
    answer:
      "Students start their day with morning yoga on the campus lawn and have scheduled outdoor sports like football and athletics. Every learner also receives weekly one-on-one academic mentoring, regular chapter assessments, and leadership check-ins.",
    keywords: [
      "sport",
      "sports",
      "football",
      "yoga",
      "fitness",
      "mentor",
      "mentoring",
      "teacher",
      "faculty",
      "activity",
      "activities",
      "routine",
      "schedule",
      "library",
    ],
    linkLabel: "Discover Campus Life",
    linkHref: "/campus-life#facilities",
  },
  {
    id: "topic-contact",
    label: "Location & Contact",
    question: "Where is the school located and how can I visit?",
    answer: `We are located at ${SITE_CONFIG.fullAddress}. Visiting hours are ${SITE_CONFIG.visitingHours}. You can call ${SITE_CONFIG.phones[0].display} or ${SITE_CONFIG.phones[1].display}, or email ${SITE_CONFIG.email.display} to book a visit.`,
    keywords: [
      "address",
      "location",
      "where",
      "map",
      "contact",
      "phone",
      "number",
      "call",
      "email",
      "visit",
      "timing",
      "timings",
      "hours",
      "sambhajinagar",
      "beed bypass",
      "satara",
    ],
    linkLabel: "Book a Campus Visit",
    linkHref: "/contact#book-visit",
  },
  {
    id: "topic-results",
    label: "Results Policy",
    question: "Where can I view official board exam results?",
    answer:
      "To maintain full transparency, verified board examination statistics and student testimonials are clearly marked as pending official publication on our Results page. Families can request the latest verified academic summary directly from the campus office or during a counselling visit.",
    keywords: [
      "result",
      "results",
      "topper",
      "toppers",
      "score",
      "marks",
      "percentage",
      "pass",
      "alumni",
      "story",
      "stories",
      "testimonial",
    ],
    linkLabel: "View Results Overview",
    linkHref: "/results",
  },
  {
    id: "topic-tour",
    label: "Virtual Tour",
    question: "Can I preview the campus online before visiting?",
    answer:
      "Yes! Our Virtual Campus Tour lets you explore 8 campus stops—including the aerial campus view, classrooms, personal mentoring, hostel rooms, evening study wing, dining hall, and morning yoga grounds.",
    keywords: ["tour", "virtual", "3d", "360", "photo", "photos", "gallery", "campus view"],
    linkLabel: "Open Virtual Tour",
    linkHref: "/virtual-tour",
  },
];

export interface GuideQueryResult {
  matched: boolean;
  title: string;
  answer: string;
  linkLabel: string;
  linkHref: string;
}

export function answerVisitorQuestion(rawQuery: string): GuideQueryResult {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return {
      matched: false,
      title: "How can I help?",
      answer:
        "Choose a topic below or ask about Classes 5–12, hostels, dining, sports, admission steps, or how to book a campus visit.",
      linkLabel: "Explore Admissions",
      linkHref: "/admissions",
    };
  }

  let bestTopic: GuideTopic | null = null;
  let bestScore = 0;

  for (const topic of VERIFIED_GUIDE_TOPICS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (query.includes(kw)) {
        score += kw.includes(" ") ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return {
      matched: true,
      title: bestTopic.label,
      answer: bestTopic.answer,
      linkLabel: bestTopic.linkLabel,
      linkHref: bestTopic.linkHref,
    };
  }

  return {
    matched: false,
    title: "Let's connect you with our school office",
    answer: `I only share verified details published on this website—so I don't have an exact answer for that question yet (such as specific fee structures or custom requests). Please call our admissions desk at ${SITE_CONFIG.phones[0].display} or send us a message on the Contact page and our team will gladly help!`,
    linkLabel: "Contact School Office",
    linkHref: "/contact#book-visit",
  };
}
