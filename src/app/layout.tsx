import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectConciergeLoader } from "@/components/ProjectConciergeLoader";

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
  title: "PrismLab · Pranshu Agarwal — Independent Engineering Showcase",
  description:
    "Editorial dark-glass engineering studio and live GitHub telemetry showcase for Pranshu Agarwal (Pranshu125), featuring AI agents, automotive edge CV, WebGL telemetry, and cloud PWAs.",
  icons: {
    icon: "/images/prismlab-icon.png",
    apple: "/images/prismlab-icon.png",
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
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#050507] text-[#f4f6fb] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#f4f6fb] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#050507]"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ProjectConciergeLoader />
      </body>
    </html>
  );
}
