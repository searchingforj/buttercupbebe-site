import type { Metadata } from "next";
import localFont from "next/font/local";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 700",
});

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  adjustFontFallback: "Times New Roman",
  variable: "--font-cormorant",
  weight: "500 700",
});

export const metadata: Metadata = {
  title: {
    default: "Buttercup Bebe Showroom",
    template: "%s | Buttercup Bebe",
  },
  description:
    "Premium wholesale children's showroom in Dallas and Atlanta for boutique retailers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
