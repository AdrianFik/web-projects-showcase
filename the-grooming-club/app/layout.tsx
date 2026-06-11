import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Grooming Club | Barbería & Estética Masculina Premium",
  description: "Experimenta el cuidado masculino de primer nivel. Reserva tu cita online con nuestros barberos expertos para cortes de cabello de precisión, degradados (fade) y arreglo de barba con toalla caliente en un ambiente industrial exclusivo.",
  keywords: ["barbería", "corte de pelo", "barbero", "degradado", "fade", "arreglo de barba", "afeitado clásico", "barbería premium"],
  authors: [{ name: "The Grooming Club" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${playfairDisplay.variable}`}>
      <body>{children}</body>
    </html>
  );
}
