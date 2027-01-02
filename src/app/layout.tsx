import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchoolGuide } from "@/components/school-guide/SchoolGuide";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Chate Residential School & Jr. College in Chhatrapati Sambhajinagar — a mobile-free residential school and junior college for Classes 5 to 12 combining CBSE & State Board academics, personal mentoring, and active campus life.";

export const metadata: Metadata = {
  metadataBase: new URL("https://choure44.github.io/chateweb-v1"),
  title: {
    default: `${SITE_CONFIG.schoolName}, ${SITE_CONFIG.city}`,
    template: `%s | ${SITE_CONFIG.schoolName}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Chate Residential School",
    "Jr. College Chhatrapati Sambhajinagar",
    "Residential School Satara Deolai Parisar",
    "Boarding School Chhatrapati Sambhajinagar",
    "Classes 5 to 12 Residential School",
    "CBSE and Maharashtra State Board Residential Campus",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.schoolName,
    title: `${SITE_CONFIG.schoolName}, ${SITE_CONFIG.city}`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "https://choure44.github.io/chateweb-v1/images/home-hero-students-campus.png",
        width: 1672,
        height: 941,
        alt: `${SITE_CONFIG.schoolName} campus and students`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.schoolName}, ${SITE_CONFIG.city}`,
    description: SITE_DESCRIPTION,
    images: ["https://choure44.github.io/chateweb-v1/images/home-hero-students-campus.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${plusJakartaSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-[#1C1B19] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-xl focus:bg-[#B90016] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <TopBar />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <SchoolGuide />
        </MotionProvider>
      </body>
    </html>
  );
}
