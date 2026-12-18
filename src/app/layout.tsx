import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const viewport: Viewport = {
  themeColor: "#0C0C0E",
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
      className={`dark scroll-smooth ${inter.variable} ${playfair.variable}`}
      style={{ backgroundColor: "#0C0C0E", color: "#F4EFE6", colorScheme: "dark" }}
    >
      <body
        className="min-h-screen bg-[#0C0C0E] text-[#F4EFE6] antialiased selection:bg-[#8DB8E8] selection:text-[#0C0C0E] font-sans"
        style={{ backgroundColor: "#0C0C0E", color: "#F4EFE6" }}
      >
        {children}
      </body>
    </html>
  );
}
