import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "IRONPEAK Fitness Studio | Dein Weg zum Erfolg",
  description: "IRONPEAK – Modernes Fitness-Studio mit professionellen Trainern, vielfältigen Kursen und flexiblen Mitgliedschaften. Starte jetzt!",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} font-sans antialiased bg-[#080808] text-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
