import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";

import { LanguageProvider } from "@/components/i18n/language-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ODOP Saathi — From Local Artisan to Global Market",
  description:
    "AI-powered artisan empowerment, digital product passports, intelligent B2B commerce, and supply-chain intelligence for Uttar Pradesh's One District One Product ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
