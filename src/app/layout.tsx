import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gio Edits - Professional Video Editing Portfolio",
  description: "Expert video editing services including color grading, motion graphics, and cinematic storytelling. View my portfolio of work across various genres.",
  keywords: ["video editing", "color grading", "motion graphics", "video portfolio", "professional editor"],
  robots: "index, follow",
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black min-h-screen`}
      >
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
