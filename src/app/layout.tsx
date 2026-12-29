import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_CONFIG } from "@/data/site";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchoolGuide } from "@/components/school-guide/SchoolGuide";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.schoolName}, ${SITE_CONFIG.city}`,
    template: `%s | ${SITE_CONFIG.schoolName}`,
  },
  description:
    "Chate Residential School & Jr. College in Chhatrapati Sambhajinagar — a structured residential school and junior college for boys and girls from Classes 5 to 12.",
  keywords: [
    "Chate Residential School",
    "Jr. College Chhatrapati Sambhajinagar",
    "Residential School Satara Deolai Parisar",
    "Boarding School Chhatrapati Sambhajinagar",
    "Classes 5 to 12 Residential School",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#15171D] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#B90016] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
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
