import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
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
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Buharri Boutique - Where Tradition Meets Elegance",
  description:
    "Discover the finest collection of traditional Nepali fashion at Buharri Boutique. Handcrafted sarees, kurta suruwal, lehenga, Dhaka fabric, jewelry, and pashmina shawls.",
  keywords: [
    "Buharri Boutique",
    "Nepali fashion",
    "traditional clothing",
    "sarees",
    "kurta suruwal",
    "lehenga",
    "Dhaka fabric",
    "pashmina",
    "Nepali jewelry",
  ],
  authors: [{ name: "Buharri Boutique" }],
  icons: {
    icon: "/boutique-logo.png",
  },
  openGraph: {
    title: "Buharri Boutique - Where Tradition Meets Elegance",
    description:
      "Discover the finest collection of traditional Nepali fashion, handcrafted with love and heritage.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
