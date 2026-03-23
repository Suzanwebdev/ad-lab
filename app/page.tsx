import type { Metadata } from "next";
import { FAQ } from "@/components/FAQ/FAQ";
import { Features } from "@/components/Features/Features";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { Showcase } from "@/components/Showcase/Showcase";
import { Stats } from "@/components/Stats/Stats";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { TrustedBy } from "@/components/TrustedBy/TrustedBy";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Meta Ads That Scale Revenue",
  description:
    "AD LAB helps businesses reach a wider audience and scale revenue with high-converting Meta ads, structured testing, and accountable reporting.",
  openGraph: {
    title: "AD LAB | Meta Ads That Scale Revenue",
    description:
      "Book a free consultation. We scale e-commerce and growth brands with disciplined Meta ads and creative systems.",
    url: "https://adlab.studio",
    type: "website",
    images: [
      {
        url: "https://picsum.photos/seed/adlab-opengraph/1200/630",
        width: 1200,
        height: 630,
        alt: "AD LAB marketing performance overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AD LAB | Meta Ads That Scale Revenue",
    description:
      "Marketing and advertising partner focused on Meta ads that convert and scale.",
    images: ["https://picsum.photos/seed/adlab-opengraph/1200/630"],
  },
};

export default function Home() {
  return (
    <>
      <main id="main-content" className={styles.main}>
        <Hero />
        <TrustedBy />
        <Features />
        <Showcase />
        <Testimonials />
        <Stats />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
