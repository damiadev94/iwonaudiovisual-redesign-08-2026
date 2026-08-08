import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iwon Audiovisual | Landing de venta y presentación de valor",
  description:
    "Landing de presentación para Iwon Audiovisual, enfocada en mostrar el valor del servicio, el portfolio y el llamado a acción principal.",
  keywords: [
    "productora audiovisual",
    "landing page",
    "artistas urbanos",
    "videoclips",
    "trap",
    "rap",
    "Argentina",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${barlow.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
