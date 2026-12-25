import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bassem Ramadan — ML Engineer, Deep Learning & AI Systems",
  description:
    "Portfolio of Bassem Ramadan — CS (Intelligent Systems) at Alexandria National University building Multitask AraBERT NLP, YOLO11s Computer Vision MLOps, and Agentic RAG Systems.",
  keywords: [
    "Bassem Ramadan",
    "Machine Learning Engineer",
    "Deep Learning",
    "NLP Engineer",
    "Computer Vision",
    "MLOps",
    "PyTorch",
    "Transformers",
    "YOLO11",
    "FastAPI",
    "Next.js",
    "Alexandria",
    "Egypt",
  ],
  authors: [{ name: "Bassem Ramadan", url: "https://github.com/BassemRamdan/Me" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Bassem Ramadan — ML Engineer & AI Systems Builder",
    description:
      "End-to-end Deep Learning, Multitask NLP, Computer Vision MLOps, and Security-First Agentic AI systems.",
    siteName: "Bassem Ramadan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bassem Ramadan — ML Engineer & AI Systems Builder",
    description: "Building tested, production-ready Machine Learning & AI Systems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
