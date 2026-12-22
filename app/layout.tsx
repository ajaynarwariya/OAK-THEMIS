import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Disclaimer from "@/components/Disclaimer";
import { BackToTop, RevealObserver } from "@/components/Effects";
import { firm, introduction } from "@/lib/content";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const garamond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${firm.website}`),
  title: { default: `${firm.name} | ${firm.descriptor}`, template: `%s | ${firm.name}` },
  description: `${introduction.body.split(". ")[0]}. ${firm.tagline}.`,
  openGraph: { type: "website", siteName: firm.name },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${garamond.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Disclaimer />
        <BackToTop />
        <RevealObserver />
      </body>
    </html>
  );
}
