import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#111216",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: SITE_CONFIG.meta.title,
  description: SITE_CONFIG.meta.description,
  keywords: [
    "ELL-AI",
    "AI hardware testing",
    "continuous validation",
    "product testing",
    "automatic emergency braking demo",
    "find failures early",
    "Physical AI Validation Platform",
    "Boundary Testing",
    "Hardware-in-the-Loop",
    "Physical Systems Validation",
    "Failure Analysis",
    "Automotive ECU Testing",
    "Autonomous Validation",
  ],
  authors: [{ name: "ELL-AI Engineering Team" }],
  openGraph: {
    title: SITE_CONFIG.meta.title,
    description: SITE_CONFIG.meta.description,
    type: "website",
    locale: "en_US",
    siteName: "ELL-AI",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.meta.title,
    description: SITE_CONFIG.meta.description,
  },
  icons: {
    icon: "/icon.svg",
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
      className={`dark scroll-smooth ${inter.variable} ${jakarta.variable}`}
      style={{ backgroundColor: "#111216", color: "#F4EFE6", colorScheme: "dark" }}
    >
      <body
        className="min-h-screen bg-[#111216] text-[#F4EFE6] antialiased selection:bg-[#D9B36C] selection:text-[#111216] font-sans"
        style={{ backgroundColor: "#111216", color: "#F4EFE6" }}
      >
        {children}
      </body>
    </html>
  );
}
