import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Foreskin Justice | Bodily Autonomy Law Firm",
  description:
    "They took your foreskin without consent. We'll make them pay. Free case evaluation for victims of non-consensual circumcision.",
  metadataBase: new URL("https://foreskinjustice.com"),
  openGraph: {
    title: "Foreskin Justice | Bodily Autonomy Law Firm",
    description:
      "They took your foreskin without consent. We'll make them pay. Free case evaluation for victims of non-consensual circumcision.",
    url: "https://foreskinjustice.com",
    siteName: "Foreskin Justice",
    images: [
      {
        url: "https://foreskinjustice.com/preview.png",
        width: 1200,
        height: 630,
        alt: "Foreskin Justice - Fighting for bodily autonomy",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Foreskin Justice | Bodily Autonomy Law Firm",
    description:
      "They took your foreskin without consent. We'll make them pay. Free case evaluation.",
    images: ["https://foreskinjustice.com/preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
