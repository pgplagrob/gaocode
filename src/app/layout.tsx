import type { Metadata } from "next";
import { Inter, Instrument_Serif, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoThai = Noto_Sans_Thai({
  variable: "--font-thai",
  subsets: ["thai"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gaocode.vercel.app"),
  title: "Weraphat Pankab — Full Stack Developer",
  description:
    "Portfolio of Weraphat Pankab, a full stack developer building web applications with Next.js, React, and TypeScript.",
  openGraph: {
    title: "Weraphat Pankab — Full Stack Developer",
    description:
      "Portfolio of Weraphat Pankab, a full stack developer building web applications with Next.js, React, and TypeScript.",
    url: "https://gaocode.vercel.app",
    siteName: "Weraphat Pankab",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weraphat Pankab — Full Stack Developer",
    description:
      "Portfolio of Weraphat Pankab, a full stack developer building web applications with Next.js, React, and TypeScript.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoThai.variable} ${instrument.variable} antialiased`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
        <SmoothScroll />
      </body>
    </html>
  );
}
