import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import CursorWaterTrail from "@/components/CursorWaterTrail";

export const metadata: Metadata = {
  title: "Duckfolio | Novebrian Setya Purwanto's Portfolio",
  
  description: "The official portfolio of Novebrian Setya Purwanto (Brian), a web developer focused on the modern web ecosystem.",
  
  keywords: ["Novebrian", "Brian", "Duckfolio", "Novebrian Setya Purwanto", "Web Developer Indonesia"],
  
  authors: [{ name: "Novebrian Setya Purwanto" }],
  
  icons: {
    icon: "/ducky.webp",
  },

  openGraph: {
    title: "Duckfolio - Novebrian Setya Purwanto",
    description: "Navigating the ocean of code and diving into the web ecosystem as calmly as a duck on a lake",
    url: "https://brian-duckyfolio.vercel.app",
    siteName: "Duckfolio",
    type: "website",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          {children}
          <CursorWaterTrail />
          <footer className="relative z-10 w-full border-t border-white/10 bg-slate-950/70 px-4 py-6 text-center text-sm text-slate-300 backdrop-blur-md">
            <p>
              © 2026 Novebrian Setya Purwanto. All rights reserved.
            </p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}