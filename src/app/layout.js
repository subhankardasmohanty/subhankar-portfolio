import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import { siteConfig } from "@/data/portfolio";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: `${siteConfig.name} | Software Engineering Portfolio`,
  description: `${siteConfig.name} — ${siteConfig.role}. ${siteConfig.tagline}`,
  keywords: [
    "Subhankar Das Mohanty",
    "Software Engineer",
    "Computer Science Engineering",
    "Next.js Portfolio",
    "Java DSA",
    "Full Stack Developer",
    "Siksha O Anusandhan ITER",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} | Software Engineering Portfolio`,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#08090B] text-[#F5F5F5] selection:bg-[#A3E635]/25 selection:text-[#F5F5F5]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
