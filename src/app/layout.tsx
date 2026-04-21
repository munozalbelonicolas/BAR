import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nightlife Group — Salón · Bar · Boliche",
  description:
    "Descubrí nuestras tres experiencias nocturnas premium: Salón de fiestas, Bar exclusivo y Boliche con la mejor música electrónica.",
  keywords: ["nightlife", "salón de fiestas", "bar", "boliche", "discoteca", "eventos"],
  openGraph: {
    title: "Nightlife Group — Salón · Bar · Boliche",
    description:
      "Tres experiencias nocturnas premium en un solo grupo.",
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
      lang="es"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050507] text-white">{children}</body>
    </html>
  );
}
