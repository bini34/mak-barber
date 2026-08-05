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
  title: "Mo Men's Salon & Spa | Premium Men's Grooming in Addis Ababa",
  description:
    "Mo Men's Salon & Spa offers premium haircuts, beard grooming, spa treatments, scalp care, and professional men's grooming services in Addis Ababa. Book your appointment today.",
  keywords: ["men's salon", "barbershop", "haircut", "beard grooming", "spa", "Addis Ababa", "men's grooming", "scalp treatment", "hot towel shave"],
  openGraph: {
    title: "Mo Men's Salon & Spa",
    description: "Premium Men's Grooming & Spa Experience in Addis Ababa.",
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
