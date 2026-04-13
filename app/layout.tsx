import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WeatherProvider } from "@/context/WeatherContext";
import DynamicBackground from "@/components/background/DynamicBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SkyCast | Dashboard Meteorológico Premium em Tempo Real",
  description: "Acompanhe o clima em sua região com SkyCast. Previsão de 5 dias, mapa de nuvens interativo e gráficos dinâmicos com design premium em vidro.",
  keywords: ["clima", "tempo", "previsão", "dashboard", "skycast", "metereologia"],
  authors: [{ name: "SkyCast Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col relative overflow-x-hidden">
        <WeatherProvider>
          <DynamicBackground />
          <div className="relative z-10">
            {children}
          </div>
        </WeatherProvider>
      </body>
    </html>
  );
}
