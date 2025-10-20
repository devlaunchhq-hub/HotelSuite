import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HotelSuite — Smarter Hotel Operations Management",
  description:
    "HotelSuite is a modern platform designed for hotel managers to streamline shift scheduling, resource allocation, and daily operations — all in one place.",
  keywords: [
    "HotelSuite",
    "hotel management software",
    "shift scheduling",
    "resource management",
    "staff management",
    "operations dashboard",
    "hospitality technology",
    "hotel operations",
  ],
  authors: [{ name: "HotelSuite Team" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "HotelSuite — Smarter Hotel Operations Management",
    description:
      "Manage shifts, teams, and resources effortlessly with HotelSuite — your all-in-one hotel operations platform.",
    url: "https://hotelsuite.app",
    siteName: "HotelSuite",
    type: "website",
    images: [
      {
        url: "https://hotelsuite.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "HotelSuite Dashboard Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HotelSuite — Smarter Hotel Operations Management",
    description:
      "HotelSuite helps hotel managers streamline shift and resource management with a modern, easy-to-use dashboard.",
    images: ["https://hotelsuite.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
