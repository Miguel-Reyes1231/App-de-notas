
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notas App",
  description: "Aplicación para crear y administrar notas",
  applicationName: "Notas App",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Notas App",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      {
        url: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/icon-512x512.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="mx-auto w-full max-w-3xl">
          <nav className="flex gap-4 px-4 py-4 md:px-8">
            <Link href="/">Inicio</Link>
            <Link href="/about">Acerca de</Link>
            <Link href="/notas">Notas</Link>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
