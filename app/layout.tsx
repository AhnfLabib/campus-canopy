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
  title: "DePauw Campus Canopy Survey",
  description: "Interactive map of the 2021 DePauw Campus Canopy Survey trees.",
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

