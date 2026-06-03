import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/footer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Navbar } from "@/components/navbar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  title: {
    default: "Aurum Surface Studio | Premium Tiles, Sanitaryware & Modular Kitchens",
    template: "%s | Aurum Surface Studio"
  },
  description:
    "A premium frontend-only showroom website for tiles, sanitaryware, bath fittings and modular kitchens with retailer WhatsApp ordering.",
  keywords: [
    "premium tiles",
    "sanitaryware",
    "modular kitchen",
    "bath fittings",
    "retailer ordering",
    "dealer pricing"
  ],
  openGraph: {
    title: "Aurum Surface Studio",
    description:
      "Luxury architectural surfaces, bathware and modular kitchen solutions for retailers, architects and designers.",
    url: "https://aurum-surface-studio.vercel.app",
    siteName: "Aurum Surface Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Luxury showroom interior"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum Surface Studio",
    description: "Premium surfaces, sanitaryware and modular kitchen collections."
  },
  metadataBase: new URL("https://aurum-surface-studio.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
