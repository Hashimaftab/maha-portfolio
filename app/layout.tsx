import type { Metadata } from "next";
import { Pacifico, Quicksand } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingBlobs } from "@/components/decorative/FloatingBlobs";
import { FloatingTeddies } from "@/components/decorative/FloatingTeddies";
import { profile } from "@/lib/content/maha";
import "./globals.css";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maha Ali | QA Engineer Portfolio",
  description: profile.summary,
  openGraph: {
    title: "Maha Ali | QA Engineer Portfolio",
    description: profile.summary,
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pacifico.variable} ${quicksand.variable}`}>
      <body className="antialiased">
        <FloatingBlobs />
        <FloatingTeddies />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
