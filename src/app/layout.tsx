import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RailSpot",
  description: "Experience the vanguard of luxury rail travel.",
};


import { AmbientSound } from '@/components/ui/AmbientSound';
import { Preloader } from '@/components/ui/Preloader';
import { FilmGrain } from '@/components/ui/FilmGrain';
import { Vignette } from '@/components/ui/Vignette';
import { HUDOverlay } from '@/components/ui/HUDOverlay';
import { DustParticles } from '@/components/ui/DustParticles';
import { Navigation } from "@/components/layout/Navigation";
import { AuthProvider } from '@/context/AuthContext';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <Preloader />
          <FilmGrain />
          <DustParticles />
          <Vignette />
          <Navigation />
          <HUDOverlay />
          <AmbientSound />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
