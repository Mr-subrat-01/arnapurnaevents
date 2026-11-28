import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NextTopLoader from "nextjs-toploader";
import { config } from "@/lib/config";
import { getImageUrl } from "@/lib/images";
import JsonLd from "@/components/JsonLd";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arnapurnaevents.in"),
  // Basic Metadata
  title: {
    default: config.company.title,
    template: "%s | Arnapurna Events & Cater",
  },
  description: "Arnapurna Events & Cater (AEC BBSR) - Leading event management company in Bhubaneswar. Professional wedding planning, corporate events, DJ nights, and catering services. Call now for unforgettable celebrations in Odisha.",
  keywords: ["Arnapurna Events", "Arnapurna Events & Cater", "AEC BBSR", "Arnapurna Events BBSR", "event management Bhubaneswar", "wedding planners Bhubaneswar", "corporate events Odisha", "DJ nights BBSR"],
  authors: [{ name: "Arnapurna Events & Cater" }],
  
  // Open Graph
  openGraph: {
    title: "Arnapurna Events & Cater - Premier Event Management in Bhubaneswar",
    description: "Professional event management services including weddings, corporate events, DJ nights and celebrations in Bhubaneswar, Odisha.",
    url: "https://www.arnapurnaevents.in",
    siteName: "Arnapurna Events & Cater",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: getImageUrl("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Arnapurna Events & Cater - Bhubaneswar",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Arnapurna Events & Cater - Premier Event Management in Bhubaneswar",
    description: "Professional wedding planning, corporate events, DJ nights, and catering services in Bhubaneswar, Odisha.",
    images: [getImageUrl("/og-image.png")],
  },

  // Icons
  icons: {
    icon: "/favicon.ico",
    apple: getImageUrl("/logo.png"),
  },

  // Robots
  robots: {
    index: true,
    follow: true,
  },

  // Other Metadata
  generator: "Next.js",
  applicationName: "Arnapurna Events & Cater",
  referrer: "origin-when-cross-origin",
  creator: "Arnapurna Events & Cater",
  publisher: "Arnapurna Events & Cater",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
      </head>
      <body className={inter.className}>
        <NextTopLoader color="var(--color-amber-400)" showSpinner={false} />

        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
