import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JKart — Shop Smart, Shop Fast",
  description: "JKart is your premium destination for electronics, fashion, home essentials, groceries, and beauty. Enjoy fast delivery and AI-powered recommendations.",
  keywords: "ecommerce, shopping, AI search, chatbot, electronics, clothing, grocery",
  authors: [{ name: "JKart Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <Providers>
          <Suspense fallback={<div className="h-16 border-b border-border-color bg-card-bg"></div>}>
            <Navbar />
          </Suspense>
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <AIChatWidget />
        </Providers>
      </body>
    </html>
  );
}

