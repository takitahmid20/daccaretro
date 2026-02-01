import type { Metadata } from "next";
import { bebasNeue, spaceGrotesk, inter } from "@/lib/fonts";
import "./globals.css";
import Script from 'next/script';

export const metadata: Metadata = {
  title: "Dacca Retro — Stories That Move Culture",
  description: "A story-driven marketing agency crafting visual narratives that speak to the heart of culture.",
  keywords: ["marketing agency", "brand storytelling", "cultural marketing", "Dhaka", "creative agency"],
  authors: [{ name: "Dacca Retro" }],
  openGraph: {
    title: "Dacca Retro — Stories That Move Culture",
    description: "A story-driven marketing agency crafting visual narratives that speak to the heart of culture.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
