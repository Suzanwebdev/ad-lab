import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { CookieConsent } from "@/components/CookieConsent/CookieConsent";
import { MobileStickyCTA } from "@/components/MobileStickyCTA/MobileStickyCTA";
import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop/ScrollToTop";
import { SocialFloat } from "@/components/SocialFloat/SocialFloat";
import "./globals.css";
import styles from "./layout.module.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adlab.studio"),
  title: {
    default: "AD LAB | Meta Ads That Scale Revenue",
    template: "%s | AD LAB",
  },
  description:
    "AD LAB is a marketing and advertising company that scales businesses with high-converting Meta ads, disciplined testing, and creative systems.",
  openGraph: {
    title: "AD LAB | Meta Ads That Scale Revenue",
    description:
      "Scale your business with high-converting Meta ads, structured testing, and creative velocity built for e-commerce growth.",
    type: "website",
    url: "https://adlab.studio",
    images: [
      {
        url: "https://picsum.photos/seed/adlab-opengraph/1200/630",
        width: 1200,
        height: 630,
        alt: "AD LAB campaign strategy preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AD LAB | Meta Ads That Scale Revenue",
    description:
      "Marketing and advertising partner for brands that need Meta ads to perform with clarity and speed.",
    images: ["https://picsum.photos/seed/adlab-opengraph/1200/630"],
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
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className={styles.body}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        {children}
        <CookieConsent />
        <SocialFloat />
        <MobileStickyCTA />
        <ScrollToTop />
      </body>
    </html>
  );
}
