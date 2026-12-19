import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Topbar from "@/components/Topbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import websiteData from "@/data/websiteData.json";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${websiteData.common.siteName} — ${websiteData.common.tagline}`,
  description:
    websiteData.categories.TravelBlog.sections.Footer.variants.WanderFooter1
      .about,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${newsreader.variable} scroll-smooth`}
    >
      <body
        className={`${dmSans.className} min-h-screen bg-[#FAF9F6] text-[15px] leading-relaxed text-slate-900 antialiased selection:bg-orange-100 selection:text-teal-950`}
      >
        <Topbar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
