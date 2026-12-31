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
    "Rooted in the Chate Group of Education’s legacy in Chhatrapati Sambhajinagar since 1986, our Satara Deolai Parisar campus brings schooling, competitive preparation, and hostel care into one calm, intentional routine.",
  audiences: {
    parents: {
      tabLabel: "For Parents",
      headline: "Peace of mind rooted in structure and transparency.",
      summary:
        "Sending a child to a residential school is a decision built on trust. We protect that trust with separate wardened hostels for boys and girls, a mobile-free campus, freshly cooked vegetarian meals, and regular parent progress conversations.",
      points: [
        "Round-the-clock supervision across dedicated boys and girls hostel wings",
        "Zero smartphone clutter—restoring deep attention and restful sleep",
        "Honest academic tracking across CBSE and Maharashtra State Board paths",
      ],
      ctaLabel: "Read Our Commitment to Families",
      ctaHref: "/about#commitments",
    },
    students: {
      tabLabel: "For Students",
      headline: "Space to ask questions, play hard, and aim higher.",
      summary:
        "Here you are never just a roll number in a crowded coaching hall. Teachers sit beside you when a concept feels tough, teammates meet you on the football field every afternoon, and quiet evening study rooms make big goals feel reachable.",
      points: [
        "Approachable teachers who explain doubts right at your desk",
        "Daily outdoor football, athletics, cricket, and morning fitness",
        "Friends across Classes 5 to 12 who push you toward your best work",
      ],
      ctaLabel: "See a Student's Day on Campus",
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
      label: "Chate Group roots in Chhatrapati Sambhajinagar",
      counter: { type: "number" as const, target: 1986 },
    },
    {
      figure: "5 – 12",
      label: "Seamless residential progression to Jr. College",
      counter: { type: "range" as const, startTarget: 5, endTarget: 12 },
    },
    {
      figure: "2 Boards",
      label: "CBSE & Maharashtra State Board academic tracks",
      counter: { type: "suffix" as const, target: 2, suffix: " Boards" },
    },
  ],
} as const;

export interface AcademicTabItem {
  id: string;
  tabLabel: string;
  grades: string;
  headline: string;
  summary: string;
  highlights: string[];
  outcomes: string;
  image: MediaAsset;
  ctaLabel: string;
  ctaHref: string;
}

export const ACADEMIC_JOURNEY_TABS: AcademicTabItem[] = [
  {
    id: "middle-school",
    tabLabel: "Middle School",
    grades: "Classes 5 – 7",
    headline: "Curiosity anchored by steady study habits.",
    summary:
      "The middle years are where confidence begins. Instead of rushing through rote notes, students build clear fundamentals in mathematics, science, and languages while learning how to organize their notebooks, time, and independent reading.",
    highlights: [
      "Concept-first classroom teaching in Maths, Science, and Languages",
      "Supervised afternoon homework and reading hours",
      "Early logical reasoning and Olympiad exposure without pressure",
    ],
    outcomes: "Builds calm academic independence before high school begins.",
    image: MEDIA_ASSETS.academicsClassroom,
    ctaLabel: "View Middle School Curriculum",
    ctaHref: "/academics#classes-5-7",
  },
  {
    id: "high-school",
    tabLabel: "High School",
    grades: "Classes 8 – 10",
    headline: "Analytical depth paired with calm board mastery.",
    summary:
      "As students move toward board examinations, we pair thorough CBSE and Maharashtra State Board coverage with weekly chapter tests and analytical foundation training—so high-stakes exams feel familiar rather than intimidating.",
    highlights: [
      "Structured weekly chapter assessments with individual paper review",
      "Early problem-solving foundation for NEET, JEE, MHT-CET & NDA",
      "One-on-one mentoring whenever a learner needs extra reinforcement",
    ],
    outcomes: "Prepares confident thinkers ready for both boards and science streams.",
    image: MEDIA_ASSETS.chateRegularTests,
    ctaLabel: "View High School Pathway",
    ctaHref: "/academics#classes-8-10",
  },
  {
    id: "jr-college",
    tabLabel: "Jr. College Science",
    grades: "Classes 11 – 12",
    headline: "Two distraction-free years built for national entrances.",
    summary:
      "Junior College integrates Class 11–12 Physics, Chemistry, Mathematics, and Biology boards with focused entrance preparation under one residential roof—eliminating hours of daily city commute so energy goes into genuine mastery.",
    highlights: [
      "Integrated board + NEET, JEE, MHT-CET & NDA coaching schedule",
      "Dedicated evening self-study blocks with on-campus subject faculty",
      "Direct leadership review of test trajectories and study plans",
    ],
    outcomes: "Maximizes focus during the two most decisive academic years.",
    image: MEDIA_ASSETS.chatePersonalMentoring,
    ctaLabel: "Explore Jr. College Science",
    ctaHref: "/academics#classes-11-12",
  },
];

export const RESIDENTIAL_STORY = {
  eyebrow: "Residential Campus Experience",
  title: "When the commute disappears, childhood gets its rhythm back.",
  description:
    "Living on campus turns fragmented city days into a calm, balanced routine. Separate supervised boys and girls wings, quiet evening study halls, and a clean stainless-steel dining mess ensure every essential is cared for thoughtfully.",
  ctaLabel: "Discover Residential Life",
  ctaHref: "/campus-life",
  highlights: [
    {
      label: "Separate Boys & Girls Hostels",
      detail: "Airy bunk dormitories with personal lockers and attentive 24/7 wardens.",
    },
    {
      label: "Supervised Study Wings",
      detail: "Quiet evening revision blocks where students focus without phone distractions.",
    },
    {
      label: "Hygienic Vegetarian Mess",
      detail: "Freshly cooked, balanced daily meals shared together as a community.",
    },
  ],
  primaryImage: MEDIA_ASSETS.chateHostelRoom,
  secondaryImages: [MEDIA_ASSETS.chateHostelStudy, MEDIA_ASSETS.chateDiningHall],
} as const;

export const LEARNERS_ACHIEVEMENT_SECTION = {
  title: "Learners' Achievement",
  statusText: "Under Development",
  note: "Verified student achievements will be featured here soon.",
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
  title: "Four calm steps from first question to campus day one.",
  description:
    "No opaque hurdles—just a candid conversation about your child’s grade, board options, and readiness for residential life.",
  cta: {
    label: "Review Admissions Guide",
    href: "/admissions",
  },
} as const;

export const HOME_VISIT_CTA = {
  eyebrow: "Satara Deolai Parisar, Chhatrapati Sambhajinagar",
  title: "Walk the corridors before you decide.",
  description:
    "Meet our teachers, see the residential wings during an ordinary school day, and ask every question that matters to your family.",
  ctaLabel: "Schedule a Campus Visit",
  ctaHref: "/contact#book-visit",
} as const;
