export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      {
        label: "Our Heritage Since 1986",
        description: "From Aurangabad classrooms to a full residential campus",
        href: "/about#heritage",
      },
      {
        label: "Leadership & Mentorship",
        description: "How educators guide students beyond textbooks",
        href: "/about#leadership",
      },
      {
        label: "For Parents & For Students",
        description: "What families trust and what learners experience daily",
        href: "/about#commitments",
      },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    children: [
      {
        label: "Learning Stages (Classes 5–12)",
        description: "Middle School, High School, and Jr. College Science",
        href: "/academics#pathways",
      },
      {
        label: "Mentorship & Testing Rhythm",
        description: "Weekly evaluations, doubt rooms, and study blocks",
        href: "/academics#approach",
      },
      {
        label: "Boards & Entrance Tracks",
        description: "CBSE, State Board, NEET, JEE, MHT-CET & NDA prep",
        href: "/academics#highlights",
      },
    ],
  },
  {
    label: "Campus life",
    href: "/campus-life",
    children: [
      {
        label: "Hostels & Dining",
        description: "Separate boys & girls wings with fresh daily meals",
        href: "/campus-life#hostel",
      },
      {
        label: "Sports & Daily Rhythm",
        description: "Morning PT, football fields, and mobile-free evenings",
        href: "/campus-life#daily-rhythm",
      },
      {
        label: "Campus Photo Gallery",
        description: "Unedited views of classrooms, dorms, and fields",
        href: "/campus-life#gallery",
      },
      {
        label: "Virtual Campus Tour",
        description: "Walk through 8 spaces before visiting in person",
        href: "/virtual-tour",
      },
    ],
  },
  {
    label: "Results",
    href: "/results",
    children: [
      {
        label: "Transparent Results Registry",
        description: "Board & entrance verification standards",
        href: "/results#board-results",
      },
      {
        label: "Community Perspectives",
        description: "Mentorship stories and student growth milestones",
        href: "/results#stories",
      },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    children: [
      {
        label: "Four-Stage Enrolment",
        description: "From first call to walking the Satara Deolai campus",
        href: "/admissions#process",
      },
      {
        label: "Prospectus & Checklist",
        description: "Grade eligibility, documents, and readiness guide",
        href: "/admissions#prospectus",
      },
      {
        label: "Start an Enquiry",
        description: "Speak with an admissions coordinator directly",
        href: "/admissions#enquiry",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_LINKS = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Campus life", href: "/campus-life" },
  { label: "Results", href: "/results" },
  { label: "Admissions", href: "/admissions" },
  { label: "Virtual Tour", href: "/virtual-tour" },
  { label: "Contact", href: "/contact" },
] as const;
