import type { Metadata } from "next";
import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Warmth & Balance — TCM Companion",
  description:
    "A gentle Traditional Chinese Medicine (TCM) chat companion for reflecting on everyday symptoms, patterns, warm foods, teas, and daily habits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${lora.variable}`}>
      <body className="font-sans antialiased bg-[#faf6f0] text-[#2c2a26] selection:bg-[#d8e3d5] selection:text-[#233224]">
        {children}
      </body>
    </html>
  );
}
