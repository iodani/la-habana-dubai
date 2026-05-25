import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Fuente principal — Figma Style Guide: Nunito
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Habana Dubai — Cocina Cubana Auténtica",
  description:
    "Restaurante de cocina cubana auténtica en Dubai. Sabores del Caribe en el corazón del Golfo Pérsico. Reserva para eventos, catering y más.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
