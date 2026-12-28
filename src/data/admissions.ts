import { MEDIA_ASSETS } from "./media";

export interface AdmissionStepItem {
  number: string;
  shortNumber: string;
  title: string;
  shortTitle: string;
  description: string;
  expandedDetail: string;
}

export const ADMISSIONS_HERO = {
  breadcrumb: "Admissions",
  eyebrow: "Admissions · Classes 5 to 12",
  title: "Admissions",
  subtitle: "Your Child's Bright Future.\nStarts Here.",
  description:
    "A clear, welcoming admission process for families seeking a disciplined residential school and junior college in Chhatrapati Sambhajinagar.",
  ctaLabel: "Enquire Now",
  ctaHref: "#enquiry",
  image: MEDIA_ASSETS.chateMentoringSession,
} as const;

export const ADMISSION_STEPS: AdmissionStepItem[] = [
  {
    number: "01",
    shortNumber: "1",
    title: "Enquire",
    shortTitle: "Enquire",
    description: "Connect with our admission desk.",
    expandedDetail:
      "Submit an online enquiry or call our admissions helpline with your child's current class and residential preferences.",
  },
  {
    number: "02",
    shortNumber: "2",
    title: "Talk",
    shortTitle: "Talk",
    description: "Discuss grade, board, and hostel needs.",
    expandedDetail:
      "Speak one-on-one with our counsellor to understand CBSE / State Board options, academic support, and boys & girls hostel routines.",
  },
  {
    number: "03",
    shortNumber: "3",
    title: "Visit",
    shortTitle: "Visit",
    description: "See the classroom and hostel in person.",
    expandedDetail:
      "Tour the Satara Deolai Parisar campus with your family, inspect classrooms and residential wings, and meet our faculty.",
  },
  {
    number: "04",
    shortNumber: "4",
    title: "Complete admission",
    shortTitle: "Complete",
    description: "The team guides you through the next steps.",
    expandedDetail:
      "Complete interaction/assessment formalities, submit required documents, and confirm enrolment with full guidance from our office.",
  },
];

export const ADMISSIONS_ELIGIBILITY = [
  {
    label: "Classes Offered",
    value:
      "Classes 5 to 10 (School) & Classes 11 to 12 (Junior College – Science)",
  },
  {
    label: "Residential Options",
    value:
      "Supervised residential hostels for boys and girls, alongside day-scholar enquiry guidance",
  },
  {
    label: "Academic Boards",
    value:
      "Structured guidance across CBSE and Maharashtra State Board tracks (confirm availability by grade during counselling)",
  },
  {
    label: "Typical Documents",
    value:
      "Previous academic report card, transfer/leaving certificate, birth certificate, and passport photographs",
  },
] as const;

export const PROSPECTUS_INFO = {
  title: "Download Prospectus",
  description:
    "Get detailed information about our academic pathways, residential life, daily schedule, and admission guidelines.",
  buttonLabel: "Download PDF Prospectus",
  statusNotice:
    "Official PDF prospectus placeholder: The latest academic year PDF brochure is awaiting final upload from the school office. Please submit an enquiry below or call our admissions desk to receive the current prospectus directly.",
} as const;
