import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Karthik Reddy | Software Engineer",
    template: "%s | Karthik Reddy",
  },

  description:
    "Portfolio of Karthik Reddy - Full Stack Developer, AI/ML Enthusiast, and Computer Science Engineering student.",

  keywords: [
    "Karthik Reddy",
    "Portfolio",
    "Software Engineer",
    "Full Stack Developer",
    "AI",
    "Machine Learning",
    "React",
    "Next.js",
    "Java",
    "Spring Boot",
    "Python",
    "FastAPI",
    "AWS",
    "Oracle Cloud",
  ],

  authors: [
    {
      name: "Karthik Reddy",
    },
  ],

  creator: "Karthik Reddy",

  openGraph: {
    title: "Karthik Reddy | Software Engineer",
    description:
      "Full Stack Developer | AI/ML Enthusiast | Computer Science Engineering Student",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Karthik Reddy | Software Engineer",
    description:
      "Full Stack Developer | AI/ML Enthusiast | Computer Science Engineering Student",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030712] text-white`}
      >
        {children}
      </body>
    </html>
  );
}