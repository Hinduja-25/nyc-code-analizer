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
  title: "Brickly | AI-Powered NYC DOB Compliance Checks",
  description: "Upload architectural plans and get instant DOB compliance checks. Reduce rejections, save time, and submit with confidence. Built for NYC architects and developers.",
  keywords: ["NYC DOB", "Building Compliance", "AI Architectural Review", "Plan Check", "NYC Building Code"],
  openGraph: {
    title: "Brickly — Instant NYC DOB Compliance",
    description: "AI-powered checks for your architectural plans. Before you submit to the DOB.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth" style={{ colorScheme: 'light' }}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-indigo-100 selection:text-indigo-900`}>
        {children}
      </body>
    </html>
  );
}
