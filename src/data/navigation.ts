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

export const TOP_BAR_LINKS = [
  { label: "Academics", href: "/academics" },
  { label: "Campus life", href: "/campus-life" },
  { label: "Results", href: "/results" },
  { label: "Admission", href: "/admissions" },
  { label: "Contact", href: "/contact" },
] as const;

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: "Academics",
    href: "/academics",
    children: [
      {
        label: "Learning Pathways (Classes 5–12)",
        description: "Foundation, Competitive Foundation, and Jr. College Science",
        href: "/academics#pathways",
      },
      {
        label: "Our Learning Approach",
        description: "Faculty guidance, assessments, and study discipline",
        href: "/academics#approach",
      },
      {
        label: "Academic Support & Highlights",
        description: "Mentoring, progress reviews, and campus resources",
        href: "/academics#highlights",
      },
    ],
  },
  {
    label: "Campus life",
    href: "/campus-life",
    children: [
      {
        label: "Residential Hostel",
        description: "Structured, supervised residential care for boys and girls",
        href: "/campus-life#hostel",
      },
      {
        label: "Sports & Fitness",
        description: "Daily outdoor play, team sports, and physical wellbeing",
        href: "/campus-life#sports",
      },
      {
        label: "Mentoring & Daily Routine",
        description: "Weekly personal mentoring and balanced campus schedules",
        href: "/campus-life#mentoring",
      },
      {
        label: "Campus Photo Gallery",
        description: "Real views of hostels, dining hall, classrooms & yoga",
        href: "/campus-life#gallery",
      },
      {
        label: "Virtual Campus Tour",
        description: "Preview campus spaces before planning your visit",
        href: "/virtual-tour",
      },
    ],
  },
  {
    label: "Results",
    href: "/results",
    children: [
      {
        label: "Academic Results Overview",
        description: "Board & competitive exam track record framework",
        href: "/results#board-results",
      },
      {
        label: "Student & Parent Stories",
        description: "Perspectives from the Chate residential community",
        href: "/results#stories",
      },
    ],
  },
  {
    label: "Admission",
    href: "/admissions",
    children: [
      {
        label: "Four-Step Admission Process",
        description: "Enquire, talk with counsellors, visit campus, and enrol",
        href: "/admissions#process",
      },
      {
        label: "Download Prospectus",
        description: "Program structure, residential guidelines, and fee enquiry",
        href: "/admissions#prospectus",
      },
      {
        label: "Admission Enquiry",
        description: "Connect with our admissions desk for Classes 5 to 12",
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
  { label: "Academics", href: "/academics" },
  { label: "Campus life", href: "/campus-life" },
  { label: "Results", href: "/results" },
  { label: "Admission", href: "/admissions" },
  { label: "Virtual Tour", href: "/virtual-tour" },
  { label: "Contact", href: "/contact" },
] as const;
