import { MEDIA_ASSETS } from "./media";

export const ABOUT_HERO = {
  breadcrumb: "About",
  eyebrow: "Our Heritage & Ethos",
  title: "Rooted in Chhatrapati Sambhajinagar since",
  titleAccent: "1986.",
  description:
    "For four decades, the Chate Group of Education has focused on one enduring idea: give young learners structured guidance, genuine mentors, and a calm space to work—and extraordinary growth follows naturally.",
  ctaLabel: "Meet Our Academic Tracks",
  ctaHref: "/academics",
  secondaryCtaLabel: "Plan a Family Visit",
  secondaryCtaHref: "/contact#book-visit",
  image: MEDIA_ASSETS.chatePrincipalDesk,
} as const;

export const HERITAGE_MILESTONES = [
  {
    year: "1986",
    title: "Foundations in Aurangabad",
    detail:
      "Chate Coaching Classes was founded in Aurangabad (now Chhatrapati Sambhajinagar), focusing on disciplined science and mathematics mentorship for secondary and higher secondary learners.",
  },
  {
    year: "1996",
    title: "Structured Study Literature",
    detail:
      "Chate Publications was established to author concise, clear study notes aligned with board syllabi and competitive entrance fundamentals.",
  },
  {
    year: "1999",
    title: "Shri Bhaskaracharya Pratisthan",
    detail:
      "The educational trust was formally founded to operate full-time schools and junior colleges integrating Maharashtra State Board and CBSE standards.",
  },
  {
    year: "2006–07",
    title: "Satara Deolai Parisar Residential Campus",
    detail:
      "Chate Residential School & Jr. College took shape as a dedicated residential campus bringing Classes 5 to 12 schooling, hostels, and entrance preparation under one roof.",
  },
] as const;

export const LEADERSHIP_ETHOS = {
  eyebrow: "Leadership & Mentorship",
  title: "Guided by educators who stay close to every classroom.",
  paragraphs: [
    "Established under the vision of the Chate Group of Education leadership, our Satara Deolai Parisar campus treats mentoring as a daily habit rather than an annual speech.",
    "Academic directors, subject teachers, and residential wardens coordinate closely so a student's classroom performance, emotional comfort, nutrition, and daily rest are seen as one connected whole.",
  ],
  principles: [
    "Clarity of concepts over mechanical memorization",
    "Predictable mobile-free daily rhythm that protects attention",
    "Direct accountability paired with genuine teacher warmth",
    "Honest, regular dialogue with parents throughout the year",
  ],
  image: MEDIA_ASSETS.chateMentoringSession,
} as const;

export const DUAL_COMMITMENTS = {
  eyebrow: "Two Perspectives, One Shared Trust",
  title: "What parents count on—and what students feel every day.",
  parentPromise: {
    label: "Our Promise to Parents",
    headline: "Safety, clarity, and honest communication.",
    items: [
      "Separate, round-the-clock wardened residential wings for boys and girls",
      "Fresh, hygienically prepared vegetarian meals in a supervised dining hall",
      "Clear CBSE & Maharashtra State Board alignment alongside NEET, JEE, MHT-CET & NDA prep",
      "Transparent progress reviews with zero inflated claims or hidden surprises",
    ],
  },
  studentExperience: {
    label: "Life Through a Student's Eyes",
    headline: "Supportive mentors, real friends, and open fields.",
    items: [
      "Teachers who sit beside you to clear doubts without judgment",
      "Quiet evening study halls where deep focus actually feels effortless",
      "Daily morning fitness and afternoon football, cricket, and house games",
      "A residential peer group across Classes 5 to 12 that feels like an extended family",
    ],
  },
} as const;
