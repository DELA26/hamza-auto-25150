import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import FindMyCarModal from "@/components/FindMyCarModal";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hamza Auto | Premium Global Car Imports to Ghana",
  description:
    "Import your dream car from China, Dubai, USA & Canada. Official distributor of Jetour & Changan. Trusted by hundreds of customers across Ghana.",
  keywords:
    "car import ghana, buy car ghana, jetour ghana, changan ghana, import car from dubai, import car from china, hamza auto",
  openGraph: {
    title: "Hamza Auto | Premium Global Car Imports to Ghana",
    description:
      "Import your dream car from China, Dubai, USA & Canada to Ghana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <FindMyCarModal />
      </body>
    </html>
  );
}
