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
    shortDesc: "Classes 5–12 tracks, CBSE & State Board",
    href: "/academics",
    icon: "book-open",
  },
  {
    id: "campus-life",
    label: "Discover Campus Life",
    shortDesc: "Hostels, 5 AM–11 PM routine, sports & dining",
    href: "/campus-life",
    icon: "building",
  },
  {
    id: "admissions",
    label: "Admission Information",
    shortDesc: "Four enrolment stages & parent checklist",
    href: "/admissions",
    icon: "clipboard",
  },
  {
    id: "contact",
    label: "Contact the School",
    shortDesc: "Book a family visit, phone & Satara Deolai address",
    href: "/contact#book-visit",
    icon: "phone",
  },
];

export const ROUTE_GUIDANCE: Record<string, RouteGuidance> = {
  "/": {
    routeLabel: "Home",
    headline: "Welcome to Chate Residential School & Jr. College",
    message:
      "Explore our Classes 5–12 residential story, toggle between Parent and Student perspectives, switch academic stage tabs, or book a family campus walkthrough.",
    suggestedActionLabel: "Read Our Story Since 1986",
    suggestedActionHref: "/about",
  },
  "/about": {
    routeLabel: "About",
    headline: "Four Decades of Educational Roots",
    message:
      "Learn how the Chate Group of Education grew in Chhatrapati Sambhajinagar from 1986 into our integrated Satara Deolai Parisar residential campus.",
    suggestedActionLabel: "See Academic Tracks",
    suggestedActionHref: "/academics",
  },
  "/academics": {
    routeLabel: "Academics",
    headline: "Depth Before Speed (Classes 5–12)",
    message:
      "Compare Middle School (5–7), High School (8–10), and Jr. College Science (11–12) across CBSE & State Board tracks with weekly testing and personal mentoring.",
    suggestedActionLabel: "Discuss Grade & Board Options",
    suggestedActionHref: "/admissions#enquiry",
  },
  "/campus-life": {
    routeLabel: "Campus Life",
    headline: "Mobile-Free Residential Rhythm",
    message:
      "Discover separate boys & girls hostels, the 5:00 AM–11:00 PM daily schedule, outdoor sports, hygienic vegetarian mess, and our 12-photo authentic gallery.",
    suggestedActionLabel: "Jump to Photo Gallery",
    suggestedActionHref: "/campus-life#gallery",
  },
  "/results": {
    routeLabel: "Results & Stories",
    headline: "Verified Records, Honest Reporting",
    message:
      "We only publish official administration-verified board statistics. Browse our mentorship practices or request printed result records from the campus office.",
    suggestedActionLabel: "Request Official Records",
    suggestedActionHref: "/contact#book-visit",
  },
  "/admissions": {
    routeLabel: "Admissions",
    headline: "Four Calm Enrolment Stages",
    message:
      "Start with a conversation, consult on board and hostel readiness, walk the campus with your family, and complete onboarding with our coordinator.",
    suggestedActionLabel: "Go to Enquiry Form",
    suggestedActionHref: "/admissions#enquiry",
  },
  "/contact": {
    routeLabel: "Contact",
    headline: "Visit Us at Satara Deolai Parisar",
    message: `Call ${SITE_CONFIG.phones[0].display}, email ${SITE_CONFIG.email.display}, or submit the visit form to walk the campus during an active school day.`,
    suggestedActionLabel: "Preview Virtual Tour First",
    suggestedActionHref: "/virtual-tour",
  },
  "/virtual-tour": {
    routeLabel: "Virtual Tour",
    headline: "Eight Authentic Campus Spaces",
    message:
      "Use the Campus Locations list or your Left/Right arrow keys to preview classrooms, personal mentoring, dormitories, study wings, dining hall, and playing fields.",
    suggestedActionLabel: "Schedule an In-Person Visit",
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
    id: "tour-about",
    stepNumber: 1,
    title: "Rooted in Chhatrapati Sambhajinagar Since 1986",
    description:
      "Operated under Shri Bhaskaracharya Pratisthan within the Chate Group of Education, our Satara Deolai Parisar campus unites schooling, mentorship, and residential care.",
    highlight: "Mobile-free residential focus for boys and girls",
    href: "/about",
    ctaLabel: "Read Our Story",
  },
  {
    id: "tour-academics",
    stepNumber: 2,
    title: "Classes 5–12 Across CBSE & State Board",
    description:
      "Progressive pathways from Middle School (5–7) and High School (8–10) to Jr. College Science (11–12), integrating NEET, JEE, MHT-CET, NDA, and Olympiad foundation.",
    highlight: "Weekly assessments + desk-side faculty mentoring",
    href: "/academics",
    ctaLabel: "Explore Academics",
  },
  {
    id: "tour-campus",
    stepNumber: 3,
    title: "A Balanced 5:00 AM – 11:00 PM Campus Rhythm",
    description:
      "Separate supervised boys and girls hostels, hygienic daily vegetarian dining, morning PT & yoga, afternoon football, and quiet supervised evening study wings.",
    highlight: "12 authentic campus photos + 8-stop Virtual Tour",
    href: "/campus-life",
    ctaLabel: "Step Inside Campus Life",
  },
  {
    id: "tour-admissions",
    stepNumber: 4,
    title: "Visit in Person Before You Decide",
    description: `Connect with our admissions desk, discuss your child's grade and hostel needs, and tour ${SITE_CONFIG.shortLocation} with your family.`,
    highlight: `Direct helpline: ${SITE_CONFIG.phones[0].display}`,
    href: "/admissions",
    ctaLabel: "Review Admissions",
  },
];

export const VERIFIED_GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "topic-about",
    label: "Heritage & Trust",
    question: "What is the history of Chate Residential School & Jr. College?",
    answer:
      "Chate Residential School & Jr. College is part of the Chate Group of Education, rooted in Chhatrapati Sambhajinagar since 1986 and operated under Shri Bhaskaracharya Pratisthan (est. 1999). The integrated Satara Deolai Parisar residential campus brings Classes 5–12 schooling, hostels, and entrance preparation under one roof.",
    keywords: ["about", "history", "heritage", "founded", "1986", "trust", "group", "founder"],
    linkLabel: "Read About Chate",
    linkHref: "/about",
  },
  {
    id: "topic-classes",
    label: "Classes & Boards",
    question: "Which classes and academic programs are offered?",
    answer:
      "We serve students from Classes 5 to 12 across Middle School (5–7), High School (8–10), and Junior College Science (11–12), with structured guidance for CBSE and Maharashtra State Board tracks alongside NEET, JEE, MHT-CET, NDA, and Olympiad foundation.",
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
      "nda",
      "junior college",
      "study",
    ],
    linkLabel: "Explore Academics",
    linkHref: "/academics#pathways",
  },
  {
    id: "topic-hostel",
    label: "Hostel & Dining",
    question: "How do the residential hostels and dining facilities work?",
    answer:
      "Our mobile-free residential campus features separate supervised hostel blocks for boys and girls with airy bunk rooms, lockers, and a structured 5:00 AM–11:00 PM routine. Freshly cooked vegetarian meals are served daily in our clean stainless-steel dining hall.",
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
      "mobile",
      "phone free",
    ],
    linkLabel: "See Hostel & Dining",
    linkHref: "/campus-life#hostel",
  },
  {
    id: "topic-admissions",
    label: "Admission Steps",
    question: "How do I apply for admission?",
    answer:
      "Enrolment follows four calm steps: 1) Start a conversation with our desk, 2) Review grade, board, and hostel options with a counsellor, 3) Visit the Satara Deolai Parisar campus with your family, and 4) Complete student interaction and document submission.",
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
    ],
    linkLabel: "Review Admissions",
    linkHref: "/admissions#process",
  },
  {
    id: "topic-sports",
    label: "Sports & Routine",
    question: "What sports and mentoring happen outside class?",
    answer:
      "Students begin at 5:00 AM with physical training and yoga, play outdoor sports like football, cricket, and kho-kho in the afternoon, and receive weekly desk-side mentoring and supervised evening self-study.",
    keywords: [
      "sport",
      "sports",
      "football",
      "cricket",
      "yoga",
      "fitness",
      "mentor",
      "mentoring",
      "routine",
      "schedule",
      "library",
    ],
    linkLabel: "Discover Campus Life",
    linkHref: "/campus-life#daily-rhythm",
  },
  {
    id: "topic-contact",
    label: "Location & Contact",
    question: "Where is the school located and how can I visit?",
    answer: `We are located at ${SITE_CONFIG.fullAddress}. Visiting hours are ${SITE_CONFIG.visitingHours}. Call ${SITE_CONFIG.phones[0].display} or ${SITE_CONFIG.phones[1].display}, or email ${SITE_CONFIG.email.display} to plan a family visit.`,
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
      "hours",
      "sambhajinagar",
      "beed bypass",
      "satara",
    ],
    linkLabel: "Plan a Family Visit",
    linkHref: "/contact#book-visit",
  },
  {
    id: "topic-results",
    label: "Results Policy",
    question: "Where can I review official board exam results?",
    answer:
      "To stay completely honest with families, official Class 10, Class 12, and entrance statistics are published only upon school administration release—no placeholder numbers are fabricated here. Visiting parents can review verified records directly at the campus office.",
    keywords: ["result", "results", "topper", "score", "marks", "percentage", "alumni", "stories"],
    linkLabel: "View Results Registry",
    linkHref: "/results",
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
        "Choose a topic above or ask about our 1986 heritage, Classes 5–12 boards, hostels, daily routine, admissions, or booking a campus visit.",
      linkLabel: "Review Admissions",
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
    answer: `I only share verified details published on this site—so I don't have a published figure for that question (such as annual fees or custom requests). Please call our admissions desk at ${SITE_CONFIG.phones[0].display} or message us on the Contact page and our team will gladly assist.`,
    linkLabel: "Contact School Office",
    linkHref: "/contact#book-visit",
  };
}
