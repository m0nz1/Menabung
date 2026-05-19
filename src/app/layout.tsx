"use client";

import { useEffect, useState } from "react";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import MobileLayout from "@/components/layout/MobileLayout";
import { WifiOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const metadata: Metadata = {
  title: "Menabung - Aplikasi Tabungan",
  description: "Aplikasi tabungan modern untuk mengatur keuangan dan target pembelian Anda",
  manifest: "/manifest.json",
  icons: {
    icon: "/icons/icon-192x192.png",
    apple: "/icons/icon-192x192.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

function OfflineIndicator() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOffline && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          className="fixed top-0 left-0 right-0 z-[120] bg-amber-500 text-white px-4 py-2 flex items-center justify-center gap-2 text-xs font-medium"
        >
          <WifiOff size={14} />
          Anda sedang offline. Data tetap tersimpan di perangkat.
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("SW registered:", reg.scope);
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                  if (confirm("Versi baru tersedia. Muat ulang sekarang?")) {
                    window.location.reload();
                  }
                }
              });
            }
          });
        })
        .catch((err) => console.error("SW registration failed:", err));
    }
  }, []);

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <OfflineIndicator />
        <MobileLayout>{children}</MobileLayout>
      </body>
    </html>
  );
}
