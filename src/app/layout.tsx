import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Galería de Filósofos - Explora el Pensamiento Humano",
  description: "Una colección interactiva de los grandes filósofos de la historia. Explora sus conceptos clave y obras principales a través de cartas interactivas.",
  keywords: ["filosofía", "filósofos", "pensamiento", "historia", "conceptos filosóficos", "obras filosóficas"],
  authors: [{ name: "Galería de Filósofos" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📜</text></svg>",
  },
  openGraph: {
    title: "Galería de Filósofos",
    description: "Explora el pensamiento de los grandes filósofos de la historia",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Galería de Filósofos",
    description: "Explora el pensamiento de los grandes filósofos de la historia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
