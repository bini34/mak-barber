import type { Metadata } from "next";
import { Bebas_Neue, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAK Barber Shop — Sharp Looks. Real Craft.",
  description:
    "Premium barbershop experience. Expert fades, classic cuts, hot shaves. Book your appointment today.",
  keywords: ["barbershop", "haircut", "fade", "barber", "MAK", "men's grooming"],
  openGraph: {
    title: "MAK Barber Shop",
    description: "Sharp Looks. Real Craft.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${playfair.variable} ${inter.variable} antialiased bg-cream`}
      >
        {children}
      </body>
    </html>
  );
}
