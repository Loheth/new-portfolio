import type { Metadata, Viewport } from "next";
import { Press_Start_2P, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LohethCraft | Full Stack AI Engineer Portfolio",
  description:
    "Loheth's professional portfolio — Full Stack AI Engineer building intelligent systems with ML, backend, and production-grade infrastructure. Minecraft-themed because building is everything.",
  keywords: [
    "AI Engineer",
    "Full Stack Developer",
    "Machine Learning",
    "Portfolio",
    "Next.js",
    "Python",
    "TypeScript",
  ],
  authors: [{ name: "Loheth" }],
  openGraph: {
    title: "LohethCraft | Full Stack AI Engineer",
    description:
      "Building AI Systems Block by Block — Full Stack AI Engineer | ML + Backend | Production Systems",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LohethCraft | Full Stack AI Engineer",
    description: "Building AI Systems Block by Block",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d1a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${pressStart2P.variable} ${jetbrainsMono.variable} ${inter.variable} bg-mc-obsidian text-mc-text-primary antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
