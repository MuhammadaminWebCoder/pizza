"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReactQueryProvider from "@/query";
import { Provider } from "react-redux";
import { store } from "@/lib/store";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz">
      <head>
        <title>React Pizza</title>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          
          <ErrorBoundary>
            <Provider store={store}>
              <ReactQueryProvider>
                {children}
                <Toaster 
                  position="top-right"
                  richColors
                  closeButton
                />
              </ReactQueryProvider>
            </Provider>
          </ErrorBoundary>
      </body>
    </html>
  );
}
