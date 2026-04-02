import type { Metadata } from "next";
import { Merienda, Inter } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const merienda = Merienda({
  variable: "--font-merienda",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "YouTube Growth Lab Armenia | Scale Your Channel & Business",
  description: "The premier marketing agency and academy for content creators and businesses in Armenia. Video production, strategy, and growth systems.",
};

import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { ReferralTracker } from "@/components/ReferralTracker";
import { Suspense } from "react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${merienda.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <LanguageProvider>
          <Suspense fallback={null}>
            <ReferralTracker />
          </Suspense>
          <Navbar />
          <main className="flex-grow pt-20">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
