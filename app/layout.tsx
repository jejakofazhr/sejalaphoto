import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SejalaPhoto — Jasa Fotografi Profesional Purwokerto",
  description:
    "Jasa fotografi profesional untuk wisuda, prewedding, event & lebih banyak lagi di Purwokerto. Mengabadikan momen berharga Anda dengan kualitas terbaik.",
  keywords: [
    "fotografi purwokerto",
    "foto wisuda",
    "foto prewedding",
    "jasa foto event",
    "sejalaphoto",
  ],
  openGraph: {
    title: "SejalaPhoto — Jasa Fotografi Profesional Purwokerto",
    description:
      "Mengabadikan momen berharga Anda dengan kualitas terbaik di Purwokerto.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
