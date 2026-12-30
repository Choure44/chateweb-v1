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
  title: "Start with a candid",
  titleAccent: "conversation.",
  subtitle: "Choosing a residential school is a family milestone.",
  description:
    "Before any paperwork, talk with our coordinators, walk the Satara Deolai Parisar campus with your child, and see how our classrooms, hostels, and dining hall feel in person.",
  ctaLabel: "Submit an Enquiry",
  ctaHref: "#enquiry",
  image: MEDIA_ASSETS.chatePrincipalDesk,
} as const;

export const ADMISSION_STEPS: AdmissionStepItem[] = [
  {
    number: "01",
    shortNumber: "1",
    title: "Start a Conversation",
    shortTitle: "Connect",
    description: "Call or send an enquiry with your child's current class.",
    expandedDetail:
      "Reach our Satara Deolai Parisar admissions desk by phone or online form so we can understand your child’s grade, preferred board, and residential questions.",
  },
  {
    number: "02",
    shortNumber: "2",
    title: "Academic & Hostel Briefing",
    shortTitle: "Consult",
    description: "Review CBSE / State Board options and hostel routines.",
    expandedDetail:
      "Sit down with a counsellor to match Classes 5–12 academic pathways, entrance foundation support, and boys & girls residential supervision to your child's needs.",
  },
  {
    number: "03",
    shortNumber: "3",
    title: "Family Campus Walkthrough",
    shortTitle: "Visit",
    description: "Inspect classrooms, bunk dorms, and dining hall firsthand.",
    expandedDetail:
      "Visit Chate Residential School & Jr. College together during an active school day—meet teachers, view the study wings, and let your child experience the atmosphere.",
  },
  {
    number: "04",
    shortNumber: "4",
    title: "Enrolment & Onboarding",
    shortTitle: "Enrol",
    description: "Complete interaction, documents, and smooth hostel settling.",
    expandedDetail:
      "Our admissions team guides your family through student interaction, document verification, and a warm first-week transition into hostel and classroom routines.",
  },
];

export const ADMISSIONS_ELIGIBILITY = [
  {
    label: "Grades Open for Enquiry",
    value:
      "Middle School (Classes 5–7), High School (Classes 8–10), and Junior College Science (Classes 11–12)",
  },
  {
    label: "Residential & Day Guidance",
    value:
      "Dedicated wardened hostels for boys and girls in a mobile-free environment, with day-scholar availability clarified by grade",
  },
  {
    label: "Board Alignment",
    value:
      "Structured guidance across CBSE and Maharashtra State Board curricula (confirm specific grade-wise seats during counselling)",
  },
  {
    label: "Documents to Keep Ready",
    value:
      "Latest academic progress report, transfer / school leaving certificate, birth certificate, and recent passport photographs",
  },
] as const;

export const PROSPECTUS_INFO = {
  title: "School Prospectus",
  description:
    "Review full academic tracks, daily hostel schedules, dining standards, and parent guidelines in one concise document.",
  buttonLabel: "Request Official Prospectus",
  statusNotice:
    "The downloadable PDF edition for the upcoming academic cycle is awaiting final upload from the school office. Submit an enquiry below or call our admissions helpline and our coordinator will share the current prospectus directly.",
} as const;
