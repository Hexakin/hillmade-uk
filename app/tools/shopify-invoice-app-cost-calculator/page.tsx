import Link from "next/link";
import { SiteNav } from "@/components/shopify/SiteNav";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import {
  APP_NAME,
  SHOPIFY_SITE_URL,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
  shopifyUrl,
} from "@/lib/shopify-data";
import CostCalculatorClient from "./CostCalculatorClient";

export const metadata = shopifyPageMetadata({
  title: "Shopify Invoice App Cost Calculator (2026 Pricing)",
  description:
    "Compare 2026 annual USD costs across FlatRate VAT Invoices ($9/mo or $89/yr unlimited), Order Printer Pro, Sufio, Vify, and Fordeer based on your monthly order volume and VAT features.",
  path: "/tools/shopify-invoice-app-cost-calculator",
});

const CALCULATOR_FAQS = [
  {
    question: "How are the 2026 Shopify invoice app prices calculated?",
    answer:
      "Every tier uses published 2026 USD pricing: FlatRate VAT Invoices ($9/mo or $89/yr unlimited), Order Printer Pro (Free up to 50 orders/mo, Starter $10 for 51–500, Growth $20 for 501–5,000, Scale $40 for 5,001–10,000), Sufio (Starter $7 up to 15 invoices, Growth $19 up to 50, Professional $49 up to 5,000 with Credit Notes & multi-language, Premium $129 unlimited), Vify (Free up to 50 latest orders, Starter $10.99, Premium $29.99), and Fordeer (Free up to 50 downloads/mo, Starter $8.95, Pro $18.95, Premium $49.99).",
  },
  {
    question: "When is a free invoicing app cheaper than FlatRate VAT Invoices?",
    answer:
      "If your store receives 50 orders per month or fewer and you only need basic PDF receipts or packing slips, free tiers from Order Printer Pro, Vify, or Fordeer cost $0/year. FlatRate VAT Invoices ($9/mo or $89/yr) becomes worthwhile once you pass 50 orders/month or need zero-code UK HMRC/EU VAT rules, sequential Credit Notes, Bulk ZIP archives, and VAT Summary CSV exports.",
  },
  {
    question: "Why does Sufio jump to $49/mo or $129/mo when checking features?",
    answer:
      "On Sufio, sequential Credit Notes and multi-language EU VAT features are unlocked starting on the Professional plan ($49/mo, capped at 5,000 invoices/month). Because Starter, Growth, and Professional lock downloads once you exceed your monthly invoice cap, removing order-cap lockouts requires Sufio's unlimited Premium plan ($129/mo).",
  },
  {
    question: "Why does Order Printer Pro cost more during peak sales months?",
    answer:
      "Order Printer Pro prices strictly by total monthly store orders rather than the number of invoices actually downloaded. Crossing 50, 500, or 5,000 total orders automatically bumps your store to $10, $20, or $40/month. FlatRate VAT Invoices keeps one flat rate regardless of order volume.",
  },
  {
    question: "Does FlatRate VAT Invoices include Peppol e-invoicing or direct SMTP attachments?",
    answer:
      "No — not in v1.0. FlatRate focuses on compliant UK HMRC and EU VAT PDF invoices, sequential Credit Notes, packing slips, Bulk ZIP exports, and Excel-safe VAT Summary CSV files delivered to customers via signed App Proxy links in your Shopify email. If you legally require Peppol/ZUGFeRD submissions or direct SMTP PDF attachments with DMARC, Sufio is still the stronger fit.",
  },
] as const;

const jsonLd = buildJsonLdGraph(
  {
    "@type": "WebApplication",
    "@id": `${shopifyUrl("/tools/shopify-invoice-app-cost-calculator")}#webapp`,
    name: "Shopify Invoice App Cost Calculator (2026 Pricing)",
    url: shopifyUrl("/tools/shopify-invoice-app-cost-calculator"),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Pricing Comparison Tool",
    operatingSystem: "Any (Web Browser)",
    isAccessibleForFree: true,
    inLanguage: "en-GB",
    description:
      "Interactive 2026 Shopify invoice app pricing calculator comparing FlatRate VAT Invoices, Order Printer Pro, Sufio, Vify, and Fordeer across monthly order volume and required UK/EU VAT features.",
    publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free browser-based cost calculator with no sign-up required.",
    },
  },
  faqSchema(CALCULATOR_FAQS),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Cost Calculator", path: "/tools/shopify-invoice-app-cost-calculator" },
  ]),
);

export default function ShopifyInvoiceAppCostCalculatorPage() {
  return (
    <div className="hm-site">
      <JsonLdScript data={jsonLd} />
      <SiteNav />

      <main id="main" className="hm-main">
        {/* Compact Hero */}
        <section className="hm-hero-compact">
          <div className="hm-container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Cost Calculator" },
              ]}
            />
            <span className="hm-eyebrow">Verified 2026 pricing · Free browser tool</span>
            <h1 className="hm-h1-page">Shopify Invoice App Cost Calculator</h1>
            <p className="hm-lead" style={{ marginBottom: 0 }}>
              Estimate your exact annual USD cost across{" "}
              <strong>{APP_NAME}</strong>, <strong>Order Printer Pro</strong>,{" "}
              <strong>Sufio</strong>, <strong>Vify</strong>, and <strong>Fordeer</strong> —
              including automatic order-volume tier jumps and feature-gated compliance plans.
            </p>
          </div>
        </section>

        {/* Interactive Tool */}
        <section className="hm-section-sm">
          <div className="hm-container">
            <CostCalculatorClient />
          </div>
        </section>

        {/* Context & Honesty Section */}
        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <div className="hm-prose">
              <h2>Three pricing traps to watch in Shopify invoice apps</h2>
              <div className="hm-grid-3" style={{ marginBlock: "8px" }}>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>Total-order tier bumps</h3>
                  <p className="hm-small">
                    Some apps bill on <em>every</em> Shopify order — even if only 5% of buyers
                    download an invoice. Crossing 500 orders during Q4 doubles your monthly fee.
                  </p>
                </div>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>Gated Credit Notes</h3>
                  <p className="hm-small">
                    Basic entry plans look cheap until you need sequential refund Credit Notes or
                    multi-language EU VAT, pushing the bill to $49+/month.
                  </p>
                </div>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>Over-cap lockouts</h3>
                  <p className="hm-small">
                    Document-capped plans can freeze invoice downloads on a busy weekend until you
                    upgrade or wait for the 1st of the next month.
                  </p>
                </div>
              </div>

              <h3>Compare side by side</h3>
              <ul>
                <li>
                  <Link href="/compare/order-printer-pro-alternative">
                    Order Printer Pro vs {APP_NAME}
                  </Link>{" "}
                  — full breakdown of automatic volume tiers and Liquid vs zero-code templates.
                </li>
                <li>
                  <Link href="/compare/sufio-alternative">Sufio vs {APP_NAME}</Link> — honest guide
                  covering when Sufio&apos;s Peppol e-invoicing and DMARC SMTP attachments justify
                  $49–$129/month.
                </li>
                <li>
                  <Link href="/tools/vat-invoice-checker">
                    Free UK &amp; EU VAT Invoice Rule Checker
                  </Link>{" "}
                  — check required document titles, GB→EU export notices, and Reverse Charge wording.
                </li>
                <li>
                  <Link href="/for-accountants">For Bookkeepers &amp; Accountants</Link> — download
                  real sample PDFs and inspect our 17-column VAT Summary CSV schema.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="hm-section">
          <div className="hm-container-narrow">
            <div className="hm-section-head">
              <h2 className="hm-h2">Frequently asked questions</h2>
              <p className="hm-body hm-muted">
                How these 2026 Shopify invoicing tiers and feature gates compare in practice.
              </p>
            </div>
            <div className="hm-faq-list">
              {CALCULATOR_FAQS.map((faq) => (
                <details key={faq.question} className="hm-faq-item">
                  <summary>{faq.question}</summary>
                  <div className="hm-faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="hm-section-sm" style={{ paddingBottom: "72px" }}>
          <div className="hm-container">
            <InstallCta
              heading="One flat price — zero surprise upgrades"
              body={`${APP_NAME} gives you unlimited orders, UK HMRC & EU VAT PDFs, sequential Credit Notes, 6 EU languages with Noto Sans Unicode fonts, Bulk ZIP, and VAT Summary CSV exports for $9 USD/mo or $89 USD/yr.`}
              secondaryLabel="Explore app features"
              secondaryHref="/flatrate-vat-invoices"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
