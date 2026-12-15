import type { Metadata } from "next";
import { Cormorant_Garamond, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectConciergeLoader } from "@/components/ProjectConciergeLoader";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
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
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"
  ),
  title: "Demiurge.Opus — Independent Engineering Showcase",
  description:
    "Editorial obsidian dark-glass engineering showcase and live GitHub telemetry directory featuring AI agents, automotive edge CV, WebGL telemetry, and cloud PWAs.",
  icons: {
    icon: "/images/demiurge-opus-icon.png",
    apple: "/images/demiurge-opus-icon.png",
  },
  openGraph: {
    title: "Demiurge.Opus — Independent Engineering Showcase",
    description:
      "Curated GitHub engineering catalog and architectural showcase in obsidian dark glass.",
    images: ["/images/demiurge-opus-lockup.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Demiurge.Opus — Independent Engineering Showcase",
    images: ["/images/demiurge-opus-lockup.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f4f6fb] antialiased">
        <div className="matte-obsidian-bg" aria-hidden="true" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-full focus:bg-[#f4f6fb] focus:px-5 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#050507] focus:outline-none focus:ring-2 focus:ring-[#2b7fff] focus:ring-offset-2 focus:ring-offset-[#050507]"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" className="relative z-10 min-h-screen">
          {children}
        </main>
        <Footer />
        <ProjectConciergeLoader />
      </body>
    </html>
  );
}
