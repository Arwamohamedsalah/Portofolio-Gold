import type { Metadata } from "next";
import { Courier_Prime, Manrope } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { ParallaxCanvas } from "@/components/ParallaxCanvas";

const displaySans = Manrope({
  variable: "--font-display",
  subsets: ["latin"],
});

const techMono = Courier_Prime({
  variable: "--font-tech",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Arwa Mohamed Salah | Portfolio",
  description:
    "Luxury-archive portfolio for Arwa Mohamed Salah — Frontend Developer, Mobile App Developer, UI/UX Designer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displaySans.variable} ${techMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black text-zinc-100">
        <ParallaxCanvas />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
