"use client";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Note: Metadata is not supported in "use client" components,
// but this is a root layout wrapper that needs ThemeProvider

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <title>THALÍA SALGADO / Empowering Sellers - CRM</title>
        <meta name="description" content="Sistema CRM para gestionar clientes, cerrar más ventas y no dejar caer a nadie" />
      </head>
      <body className={`${inter.variable} font-sans min-h-screen bg-white dark:bg-slate-950`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
