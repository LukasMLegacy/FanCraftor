import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AgeGateBfcacheReset } from "@/components/AgeGateBfcacheReset";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeInit } from "@/components/ThemeInit";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--fc-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--fc-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fancraftor.com"),
  title: {
    default: "Fancraftor",
    template: "%s · Fancraftor",
  },
  description:
    "Professional directory for digital creators, artists, and independent specialists.",
  authors: [{ name: "Fancraftor" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Fancraftor",
    url: "https://fancraftor.com/",
    title: "Fancraftor — Creative talent directory",
    description:
      "Discover digital professionals and creative talent for collaborations and projects.",
  },
  twitter: {
    card: "summary",
    title: "Fancraftor — Creative talent directory",
    description:
      "Discover digital professionals and creative talent for collaborations and projects.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${playfair.variable}`}
    >
      <head>
        <ThemeInit />
      </head>
      <body className="antialiased overflow-x-hidden min-h-full flex flex-col">
        <AgeGateBfcacheReset />
        <SiteHeader />
        <main className="flex-1 w-full">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
