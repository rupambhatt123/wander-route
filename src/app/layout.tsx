import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import websiteData from "@/data/websiteData.json";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${websiteData.common.siteName} — ${websiteData.common.tagline}`,
  description:
    "International travel stories, foreign destinations, rail & ferry guides, and honest budgets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-[#FFFDF9] font-normal text-slate-900 antialiased`}
      >
        <Topbar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
