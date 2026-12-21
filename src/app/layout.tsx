import type { Metadata } from "next";
import { Alex_Brush, Cormorant_Garamond, Philosopher } from "next/font/google";
import "./globals.css";

// Exciting, whimsical Runethia-inspired readable body font
const bodyFont = Philosopher({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

// UNTOUCHED script font for "Heal yourself with" (Priestacy-style)
const scriptFont = Alex_Brush({
  subsets: ["latin"],
  variable: "--font-script",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Heal yourself with THE CHINESE MEDICINE",
  description:
    "A gentle Traditional Chinese Medicine (TCM) chat companion inspired by Heal Yourself with Traditional Chinese Medicine by Dr. Lily Choi & Bess Koutroumanis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${cormorant.variable} ${scriptFont.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
