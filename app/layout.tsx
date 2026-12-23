import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond, Newsreader, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { localPreview } from "@/lib/preview";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import "./shopify.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
  preload: true,
});

// Retained with preload: false for legacy routes so Shopify pages stay fast and lean.
const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
  preload: false,
});
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s · Hillmade",
  },
  description:
    "Hillmade builds flat-rate, privacy-first Shopify apps in the UK. Home of FlatRate VAT Invoices: unlimited UK & EU VAT PDF invoices, credit notes, and packing slips for $9 USD/month.",
  robots: { index: !localPreview(), follow: !localPreview() },
  authors: [{ name: "Jonathan Hill", url: `${siteUrl}/about` }],
  creator: "Hillmade",
  publisher: "Hillmade",
  category: "business",
  keywords: [
    "Shopify VAT invoice app",
    "FlatRate VAT Invoices",
    "UK HMRC VAT invoice Shopify",
    "EU B2B reverse charge Shopify",
    "Shopify Legacy Order Printer alternative",
    "Shopify credit notes PDF",
    "flat rate Shopify invoice app",
  ],
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${plusJakarta.variable} ${sans.variable} ${serif.variable} ${display.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
