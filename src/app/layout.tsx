import type { Metadata } from "next";
import { Amiri, Inter } from "next/font/google";
import "./globals.css";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Maktaba AI — Islamic Research Assistant",
  description:
    "AI-powered research tool for Islamic scholars. Search Quran, Sunnah, and major Fatawa collections including Ibn Baz and Ibn Uthaymeen.",
  keywords: ["Quran", "Sunnah", "Fatawa", "Islamic Research", "Ibn Baz", "Ibn Uthaymeen", "Hadith"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${amiri.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
