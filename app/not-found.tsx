import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav } from "@/components/shopify/SiteNav";
import { SiteFooter } from "@/components/shopify/SiteFooter";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="hm-site">
      <SiteNav />
      <main id="main" className="hm-main">
        <section className="hm-hero-compact" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
          <div className="hm-container-narrow">
            <span className="hm-eyebrow">404 · Not Found</span>
            <h1 className="hm-h1-page">This page could not be found.</h1>
            <p className="hm-lead">
              The link may have moved or been typed incorrectly. Jump back to Hillmade or explore FlatRate VAT Invoices and our free VAT rule checker below.
            </p>
            <div className="hm-btn-row">
              <Link href="/" className="hm-btn hm-btn-primary">
                Go to homepage
              </Link>
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary">
                FlatRate VAT Invoices
              </Link>
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-secondary">
                Free VAT Rule Checker
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
