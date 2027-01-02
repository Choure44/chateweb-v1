import { MEDIA_ASSETS, type MediaAsset } from "./media";

export interface HeroSlide {
  id: string;
  href: string;
  ariaLabel: string;
  image: MediaAsset;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "landing-aiming-higher",
    href: "/about",
    ariaLabel:
      "Chate Residential School & Jr. College — Aiming higher with 4 new floors. Learn more about us.",
    image: MEDIA_ASSETS.homeLandingBanner1,
  },
  {
    id: "landing-dream-big",
    href: "/admissions",
    ariaLabel:
      "Dream Big at Chate Residential School & Jr. College, Chhatrapati Sambhajinagar. Explore admissions.",
    image: MEDIA_ASSETS.homeLandingBanner2,
  },
  {
    id: "landing-learn-lead",
    href: "/campus-life",
    ariaLabel:
      "Learn and Lead at Chate Residential School & Jr. College. Explore campus life.",
    image: MEDIA_ASSETS.homeLandingBanner3,
  },
];

export const CHATE_PHILOSOPHY = {
  eyebrow: "The Chate Philosophy",
  title: "Focused days shape independent young adults.",
  intro:
    "Since 1986, Chate has brought Classes 5–12 schooling, competitive exam readiness, and residential care together on one calm campus in Chhatrapati Sambhajinagar.",
  audiences: {
    parents: {
      tabLabel: "For Parents",
      headline: "Structure, care, and clear communication.",
      summary:
        "Separate boys and girls hostels, a mobile-free routine, and regular progress updates keep families informed.",
      points: [
        "24/7 wardened hostels for boys and girls",
        "Mobile-free campus for focus and restful sleep",
        "Regular progress reviews across CBSE & State Board",
      ],
      ctaLabel: "Our Commitment to Families",
      ctaHref: "/about#commitments",
    },
    students: {
      tabLabel: "For Students",
      headline: "Space to ask, play, and aim higher.",
      summary:
        "Approachable teachers, daily outdoor sports, and quiet study wings make ambitious goals feel achievable.",
      points: [
        "Desk-side doubt solving with subject teachers",
        "Daily football, athletics, cricket, and morning fitness",
        "Peer community across Classes 5 to 12",
      ],
      ctaLabel: "A Student's Day on Campus",
      ctaHref: "/campus-life#daily-rhythm",
    },
  },
  slides: [
    {
      id: "philosophy-parent-mentoring",
      image: MEDIA_ASSETS.philosophyParentMentoring,
      objectPosition: "object-[center_62%]",
    },
    {
      id: "philosophy-students-campus",
      image: MEDIA_ASSETS.philosophyStudentsCampus,
      objectPosition: "object-center",
    },
  ],
  heritageFacts: [
    {
      figure: "1986",
      label: "Education roots in Chhatrapati Sambhajinagar",
      counter: { type: "number" as const, target: 1986 },
    },
    {
      figure: "5 – 12",
      label: "Residential school to Jr. College",
      counter: { type: "range" as const, startTarget: 5, endTarget: 12 },
    },
    {
      figure: "2 Boards",
      label: "CBSE & Maharashtra State Board",
      counter: { type: "suffix" as const, target: 2, suffix: " Boards" },
    },
  ],
} as const;

export type AcademicTabIconKey = "graduation" | "school" | "flask";

export type AcademicFeatureIconKey =
  | "book-open"
  | "clock"
  | "trophy"
  | "file-check"
  | "target"
  | "users"
  | "atom"
  | "trending-up";

export interface AcademicTabItem {
  id: string;
  tabLabel: string;
  tabIcon: AcademicTabIconKey;
  grades: string;
  headline: string;
  headlineLead: string;
  headlineAccent: string;
  summary: string;
  highlights: string[];
  highlightIcons: [
    AcademicFeatureIconKey,
    AcademicFeatureIconKey,
    AcademicFeatureIconKey,
  ];
  outcomes: string;
  image: MediaAsset;
  ctaLabel: string;
  ctaHref: string;
}

export const ACADEMIC_JOURNEY_TABS: AcademicTabItem[] = [
  {
    id: "middle-school",
    tabLabel: "Middle School",
    tabIcon: "graduation",
    grades: "Classes 5 – 7",
    headline: "Strong fundamentals and steady habits.",
    headlineLead: "Strong fundamentals and",
    headlineAccent: "steady habits.",
    summary:
      "Students build clarity in Maths, Science, and Languages alongside organized daily study and reading routines.",
    highlights: [
      "Concept-first teaching in Maths, Science, and Languages",
      "Supervised afternoon homework and reading hours",
      "Early reasoning and Olympiad exposure",
    ],
    highlightIcons: ["book-open", "clock", "trophy"],
    outcomes: "Builds calm academic independence before high school begins.",
    image: MEDIA_ASSETS.academicsClassroom,
    ctaLabel: "Middle School Details",
    ctaHref: "/academics#classes-5-7",
  },
  {
    id: "high-school",
    tabLabel: "High School",
    tabIcon: "school",
    grades: "Classes 8 – 10",
    headline: "Analytical depth and board readiness.",
    headlineLead: "Analytical depth and",
    headlineAccent: "board readiness.",
    summary:
      "Thorough CBSE and Maharashtra State Board coverage paired with weekly chapter tests and analytical foundation.",
    highlights: [
      "Weekly chapter assessments with paper review",
      "Early foundation for NEET, JEE, MHT-CET & NDA",
      "One-on-one mentoring for extra reinforcement",
    ],
    highlightIcons: ["file-check", "target", "users"],
    outcomes: "Prepares confident thinkers ready for both boards and science streams.",
    image: MEDIA_ASSETS.chateRegularTests,
    ctaLabel: "High School Details",
    ctaHref: "/academics#classes-8-10",
  },
  {
    id: "jr-college",
    tabLabel: "Jr. College Science",
    tabIcon: "flask",
    grades: "Classes 11 – 12",
    headline: "Focused years for boards and entrances.",
    headlineLead: "Focused years for",
    headlineAccent: "boards and entrances.",
    summary:
      "Integrated Class 11–12 Physics, Chemistry, Maths, and Biology boards with focused entrance preparation on campus.",
    highlights: [
      "Integrated board + NEET, JEE, MHT-CET & NDA schedule",
      "Supervised evening self-study with subject faculty",
      "Regular test analysis and study planning",
    ],
    highlightIcons: ["atom", "book-open", "trending-up"],
    outcomes: "Maximizes focus during the two most decisive academic years.",
    image: MEDIA_ASSETS.chatePersonalMentoring,
    ctaLabel: "Jr. College Science Details",
    ctaHref: "/academics#classes-11-12",
  },
];

export const RESIDENTIAL_STORY = {
  eyebrow: "Residential Campus Experience",
  title: "A calm daily routine, built on campus.",
  description:
    "Living on campus replaces daily commutes with supervised hostels, quiet evening study halls, and freshly cooked vegetarian meals.",
  ctaLabel: "Explore Campus Life",
  ctaHref: "/campus-life",
  highlights: [
    {
      label: "Hostel Wings",
      detail: "Separate boys and girls dormitories with 24/7 wardens.",
    },
    {
      label: "Evening Study",
      detail: "Quiet, supervised study halls free from smartphone distractions.",
    },
    {
      label: "Campus Dining",
      detail: "Hygienic, freshly prepared vegetarian meals served daily.",
    },
  ],
  primaryImage: MEDIA_ASSETS.chateHostelRoom,
  secondaryImages: [MEDIA_ASSETS.chateHostelStudy, MEDIA_ASSETS.chateDiningHall],
} as const;

export const LEARNERS_ACHIEVEMENT_SECTION = {
  title: "Learners' Achievement",
  statusText: "Under Development",
  note: "Verified student achievements will be published here soon.",
} as const;

export interface StoryCarouselItem {
  id: string;
  tag: string;
  statusBadge: string;
  headline: string;
  body: string;
  footerLabel: string;
  image: MediaAsset;
}

export const STORY_CAROUSEL_ITEMS: StoryCarouselItem[] = [
  {
    id: "story-mentorship",
    tag: "Faculty Mentorship",
    statusBadge: "Verified Practice",
    headline: "No doubt waits until exam week.",
    body: "Instead of letting small misconceptions snowball across a term, Chate teachers sit beside learners during classroom practice and review sessions—turning hesitation into quiet mastery.",
    footerLabel: "Weekly one-on-one academic check-ins across Classes 5–12",
    image: MEDIA_ASSETS.chatePersonalMentoring,
  },
  {
    id: "story-leadership",
    tag: "Academic Accountability",
    statusBadge: "Verified Practice",
    headline: "Direct conversations with campus leadership.",
    body: "Students regularly meet academic mentors and college leadership to review study calendars, test sheets, and personal targets—building habits of self-reflection early.",
    footerLabel: "Structured progress reviews shared openly with parents",
    image: MEDIA_ASSETS.chateMentoringSession,
  },
  {
    id: "story-board-honesty",
    tag: "Official Results Standard",
    statusBadge: "Verified Data Policy",
    headline: "Real records, never inflated claims.",
    body: "We do not display unverified percentages or sample toppers on this website. Official Class 10, Class 12, and entrance examination summaries are published only upon school verification and shared openly during family visits.",
    footerLabel: "Official annual result records available from the campus office",
    image: MEDIA_ASSETS.chateRegularTests,
  },
  {
    id: "story-voices-slot",
    tag: "Student & Parent Voices",
    statusBadge: "Official Profiles Coming Soon",
    headline: "Authentic stories from families who walked this campus.",
    body: "Dedicated verified profiles featuring alumni, current residential students, and parents are being compiled directly with the Chate administration and will appear here without embellishment.",
    footerLabel: "Visit Results & Stories for our verification framework",
    image: MEDIA_ASSETS.chateStudentCommunity,
  },
];

export interface InstaPostItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: MediaAsset;
  objectPosition: string;
  href: string;
}

export const INSTA_COMMUNITY_SECTION = {
  title: "Check out our Insta Community",
  followLabel: "Follow us",
  followHref: "#footer-social",
  posts: [
    {
      id: "insta-mentoring",
      category: "STUDENTS · MENTORING",
      title: "One-to-one support that makes the difference",
      description:
        "Small groups and steady guidance keep every learner moving forward.",
      image: MEDIA_ASSETS.chatePersonalMentoring,
      objectPosition: "object-[center_20%]",
      href: "/academics#approach",
    },
    {
      id: "insta-classroom",
      category: "CLASSROOM",
      title: "Focused minds in every classroom",
      description:
        "A look inside a typical lesson day at Chate, Chhatrapati Sambhajinagar.",
      image: MEDIA_ASSETS.academicsClassroom,
      objectPosition: "object-center",
      href: "/academics",
    },
    {
      id: "insta-practice",
      category: "ACADEMICS",
      title: "Steady practice that builds clarity",
      description:
        "Structured weekly assessments that turn concepts into lasting confidence.",
      image: MEDIA_ASSETS.chateRegularTests,
      objectPosition: "object-[center_20%]",
      href: "/campus-life#gallery",
    },
  ] as InstaPostItem[],
} as const;

export interface BlogPostItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: MediaAsset;
  objectPosition: string;
  href: string;
}

export const BLOGS_CORNER_SECTION = {
  title: "Blogs Corner",
  posts: [
    {
      id: "blog-study-routine",
      category: "STUDY TIPS",
      title: "How a well-structured study routine supports academic focus",
      description:
        "Simple daily habits that help residential students plan, revise, and rest well.",
      image: MEDIA_ASSETS.chateHostelStudy,
      objectPosition: "object-center",
      href: "/campus-life#daily-rhythm",
    },
    {
      id: "blog-board-choice",
      category: "ADMISSIONS",
      title: "Choosing between CBSE and State Board for Classes 5 to 12",
      description:
        "What families should weigh when deciding on the right curriculum for their child.",
      image: MEDIA_ASSETS.homeHeroStudents,
      objectPosition: "object-[58%_18%]",
      href: "/academics",
    },
    {
      id: "blog-mentorship",
      category: "MENTORSHIP",
      title: "Why guided mentoring builds lasting confidence",
      description:
        "How regular faculty and peer check-ins help students speak up and stay motivated.",
      image: MEDIA_ASSETS.chateMentoringSession,
      objectPosition: "object-[center_18%]",
      href: "/academics#approach",
    },
  ] as BlogPostItem[],
} as const;

export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS_SECTION = {
  title: "FAQs",
  items: [
    {
      id: "faq-programmes",
      question: "What programmes does Chate offer?",
      answer:
        "Chate Residential School & Jr. College offers Classes 5 to 12 across CBSE and Maharashtra State Board tracks, with integrated foundation support for NEET, JEE, MHT-CET, and NDA.",
    },
    {
      id: "faq-apply",
      question: "How do I apply?",
      answer:
        "Start by calling our admissions desk or submitting an enquiry on the Admissions page. Our coordinators guide your family through grade placement, board options, and a campus visit.",
    },
    {
      id: "faq-campus",
      question: "Where is the campus?",
      answer:
        "Our residential campus is located at Gat No. 98, Beed Bypass Road, Satara Deolai Parisar, Chhatrapati Sambhajinagar, Maharashtra 431010.",
    },
  ] as HomeFaqItem[],
} as const;

export const HOME_VIRTUAL_TOUR_BANNER = {
  eyebrow: "Virtual Campus Exploration",
  title: "Step onto the campus before you make the trip.",
  description:
    "Explore eight real spaces—from classrooms and personal mentoring desks to bunk dormitories, dining halls, and sports grounds—at your own pace.",
  ctaLabel: "Walk Through 8 Campus Spaces",
  ctaHref: "/virtual-tour",
  badgeLabel: "Virtual Tour",
  image: MEDIA_ASSETS.campusBuilding,
} as const;

export const HOME_ADMISSIONS_PREVIEW = {
  eyebrow: "Admissions Journey",
  title: "Four simple steps to enrol.",
  description:
    "A clear, personal process from your first call to day one on campus.",
  cta: {
    label: "Admissions Guide",
    href: "/admissions",
  },
} as const;

export const HOME_VISIT_CTA = {
  eyebrow: "Satara Deolai Parisar, Chhatrapati Sambhajinagar",
  title: "Visit the campus in person.",
  description:
    "Meet our faculty, tour the classrooms and hostels, and discuss your child’s academic plan.",
  ctaLabel: "Book a Visit",
  ctaHref: "/contact#book-visit",
} as const;
