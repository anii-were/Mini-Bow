import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import CursorGlow from "@/components/CursorGlow";
import FloatingSparkles from "@/components/FloatingSparkles";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { StoreProvider } from "@/lib/store";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: "400",
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mini Bow — Small Bows, Big Smiles",
    template: "%s · Mini Bow",
  },
  description:
    "Handmade bows, hair clips & gift sets crafted with love. Cute accessories that make every day a little sweeter.",
  keywords: [
    "mini bow",
    "handmade bows",
    "hair bows",
    "hair clips",
    "gift sets",
    "mystery boxes",
    "sticker packs",
    "cute accessories",
    "India",
  ],
  applicationName: "Mini Bow",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Mini Bow",
    title: "Mini Bow — Small Bows, Big Smiles",
    description:
      "Handmade bows, hair clips & gift sets crafted with love. Cute accessories that make every day a little sweeter.",
  },
  twitter: {
    card: "summary",
    title: "Mini Bow — Small Bows, Big Smiles",
    description:
      "Handmade bows, hair clips & gift sets crafted with love. Cute accessories that make every day a little sweeter.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${vt323.variable} font-sans antialiased`}
    >
      <body className="flex min-h-svh flex-col">
        <StoreProvider>
          <div className="crt-overlay" />
          <CursorGlow />
          <FloatingSparkles />
          <SmoothScroll />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </StoreProvider>
      </body>
    </html>
  );
}
