import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = "https://betascale.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BetaScale — Independent Research & Engineering",
    template: "%s | BetaScale",
  },
  description:
    "Scale beyond prototypes. Research-driven engineering for long-term software products.",
  keywords: [
    "BetaScale",
    "Software Research",
    "Systems Engineering",
    "Applied AI Research",
    "Distributed Systems",
    "Developer Tools",
  ],
  authors: [{ name: "BetaScale" }],
  creator: "BetaScale",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "BetaScale",
    title: "BetaScale — Scale beyond prototypes.",
    description:
      "Independent research & engineering organization. We research, engineer and build software systems designed for long-term value.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BetaScale — Scale beyond prototypes.",
    description:
      "Research-driven engineering for long-term software products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#08090A] text-[#F7F8F8] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-[#F7F8F8] focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium focus:text-[#08090A]"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
