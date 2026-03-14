import type { Metadata } from "next";
import {
  DM_Sans,
  DM_Mono,
  Playfair_Display,
} from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "DePauw Tree Map — Campus Canopy Survey 2021",
  description: "Interactive map of 658 trees across 13 zones. Explore species, size, and native status from the 2021 DePauw Campus Canopy Survey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable} antialiased bg-[color:var(--bark)] text-[color:var(--cream)] font-sans`}
      >
        {children}
      </body>
    </html>
  );
}

