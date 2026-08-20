import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Heenzy — Reimagined Comfort | Premium Sneakers & Streetwear",
  description: "Not Just Shoes. A Lifestyle. Discover the Heenzy collection of bold, urban sneakers engineered for ultimate comfort and aesthetic distinction.",
  keywords: ["sneakers", "streetwear", "urban fashion", "Heenzy", "shoes", "comfort", "reimagined comfort"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${anton.variable} ${inter.variable} antialiased selection:bg-[#E8FF3D] selection:text-[#0D0D0D]`}
    >
      <body className="bg-[#0D0D0D] text-[#111111] font-body overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
