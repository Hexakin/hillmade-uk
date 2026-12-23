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
import VatCheckerClient from "./VatCheckerClient";

export const metadata = shopifyPageMetadata({
  title: "Free Shopify UK & EU VAT Invoice Rule Checker",
  description:
    "Check whether your Shopify order needs a VAT INVOICE, INVOICE, or CREDIT NOTE — with copy-ready HMRC, post-Brexit GB → EU export, NI (XI), and EU B2B Reverse Charge notices.",
  path: "/tools/vat-invoice-checker",
});

const TOOL_FAQS = [
  {
    question: "Should a GB Shopify store use Reverse Charge when selling goods to an EU business?",
    answer:
      "Usually no. Since Brexit, Great Britain (GB) sits outside the EU VAT territory, so physical goods shipped from GB to an EU business are normally a zero-rated export from the UK (VATA 1994 s.30(6)) rather than an intra-EU Reverse Charge supply. Reverse Charge still applies to cross-border intra-EU supplies, Northern Ireland (XI) B2B goods to the EU under the Windsor Framework, and certain cross-border B2B services.",
  },
  {
    question: "What should I call an invoice if I am not UK VAT registered?",
    answer:
      "Title the document INVOICE — never VAT INVOICE. You must not show a VAT number, VAT rate, or VAT amount on invoices issued while your business is not VAT registered.",
  },
  {
    question: "When must a UK Shopify invoice show a GBP VAT equivalent?",
    answer:
      "Under HMRC VAT Notice 700 (section 16.3), if you are UK VAT registered and issue a VAT invoice charging UK VAT in a foreign currency such as EUR or USD, you must show the total VAT payable in GBP sterling using an HMRC-accepted exchange rate.",
  },
  {
    question: "Can I just edit the original invoice when refunding a Shopify order?",
    answer:
      "No. For VAT accounting, never overwrite or delete a previously issued VAT invoice. Issue a separate sequential Credit Note (for example, CN-1001) referencing the original invoice number and issue date, with the refunded net and VAT amounts adjusted proportionally.",
  },
  {
    question: "Does this tool send or store any order or customer data?",
    answer:
      "No. Every rule check runs entirely inside your web browser with zero backend requests, zero cookies, and no account required. Bookmark this page for your store team or bookkeeper.",
  },
] as const;

const jsonLd = buildJsonLdGraph(
  {
    "@type": "WebApplication",
    "@id": `${shopifyUrl("/tools/vat-invoice-checker")}#webapp`,
    name: "Free Shopify UK & EU VAT Invoice Rule Checker",
    url: shopifyUrl("/tools/vat-invoice-checker"),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "VAT & Invoicing Reference Tool",
    operatingSystem: "Any (Web Browser)",
    isAccessibleForFree: true,
    inLanguage: "en-GB",
    description:
      "Instant client-side rule checker for UK HMRC, Northern Ireland (XI), post-Brexit GB → EU exports, EU B2B Reverse Charge notices, non-VAT invoices, foreign-currency GBP VAT equivalent warnings, and refund Credit Notes.",
    publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "GBP",
      description: "Free interactive browser tool, no sign-up required.",
    },
  },
  faqSchema(TOOL_FAQS),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Free VAT Rule Checker", path: "/tools/vat-invoice-checker" },
  ]),
);

export default function VatInvoiceCheckerPage() {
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
                { label: "Free VAT Rule Checker" },
              ]}
            />
            <span className="hm-eyebrow">Free browser tool · Bookmark for your bookkeeper</span>
            <h1 className="hm-h1-page">Free Shopify UK &amp; EU VAT Invoice Rule Checker</h1>
            <p className="hm-lead" style={{ marginBottom: 0 }}>
              Find out in seconds whether a Shopify order needs a{" "}
              <strong>VAT INVOICE</strong>, <strong>INVOICE</strong>, or{" "}
              <strong>CREDIT NOTE</strong> — complete with copy-ready HMRC, post-Brexit export,
              Northern Ireland (XI), and EU B2B Reverse Charge wording plus a tailored field
              checklist.
            </p>
          </div>
        </section>

        {/* Interactive Tool */}
        <section className="hm-section-sm">
          <div className="hm-container">
            <VatCheckerClient />
          </div>
        </section>

        {/* Educational Explainer */}
        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <div className="hm-prose">
              <h2>How these UK &amp; EU Shopify invoice rules fit together</h2>
              <p>
                Generic Shopify receipt templates often treat every order the same — printing the
                wrong title, missing mandatory notices, or skipping currency equivalents that
                HMRC expects at VAT return time. Selecting the right document title and legal
                notice comes down to four checks:
              </p>

              <div className="hm-grid-2" style={{ marginBlock: "8px" }}>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>1. VAT INVOICE vs INVOICE</h3>
                  <p className="hm-small">
                    Only VAT-registered businesses can issue a <strong>VAT INVOICE</strong>. Below
                    the UK £90,000 threshold (if unregistered), title documents{" "}
                    <strong>INVOICE</strong> and omit VAT numbers, rates, and tax breakdowns.
                  </p>
                </div>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>2. GB → EU export vs XI Reverse Charge</h3>
                  <p className="hm-small">
                    Great Britain (GB) ships goods to the EU as zero-rated exports. Northern
                    Ireland (XI) remains in the EU VAT area for goods under the Windsor Framework,
                    using Reverse Charge for verified B2B EU buyers.
                  </p>
                </div>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>3. Foreign-currency GBP callouts</h3>
                  <p className="hm-small">
                    Selling through Shopify Markets in EUR or USD? HMRC requires UK VAT payable to
                    appear in <strong>GBP sterling</strong> on invoices charging UK VAT, and EU
                    rules require VAT in the relevant national filing currency.
                  </p>
                </div>
                <div className="hm-card">
                  <h3 style={{ marginTop: 0 }}>4. Refunds require Credit Notes</h3>
                  <p className="hm-small">
                    Never overwrite an issued invoice after a partial or full Shopify refund.
                    Create a sequential <strong>CREDIT NOTE</strong> (e.g.{" "}
                    <code>CN-1001</code>) linked back to the original invoice number.
                  </p>
                </div>
              </div>

              <h3>Related guides &amp; tools</h3>
              <ul>
                <li>
                  <Link href="/guides/shopify-uk-eu-vat-invoice-requirements">
                    UK HMRC &amp; EU B2B Reverse Charge Shopify VAT Invoice Requirements Guide
                  </Link>{" "}
                  — full breakdown of mandatory fields, multi-rate 0%/5%/20% summaries, and credit
                  note record-keeping.
                </li>
                <li>
                  <Link href="/guides/shopify-legacy-order-printer-migration">
                    Shopify Legacy Order Printer Sunset (Jan 6, 2027) Migration Guide
                  </Link>{" "}
                  — switch away from Liquid templates in under five minutes.
                </li>
                <li>
                  <Link href="/flatrate-vat-invoices">{APP_NAME}</Link> — automate all of these
                  notices, Unicode European fonts, packing slips, bulk ZIP archives, and VAT
                  Summary CSV exports for a flat $9 USD/month (or $89/year) with unlimited orders.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Visible FAQ matching FAQPage JSON-LD */}
        <section className="hm-section">
          <div className="hm-container-narrow">
            <div className="hm-section-head">
              <h2 className="hm-h2">Frequently asked questions</h2>
              <p className="hm-body hm-muted">
                Quick answers to the edge cases UK and EU Shopify merchants ask about most often.
              </p>
            </div>
            <div className="hm-faq-list">
              {TOOL_FAQS.map((faq) => (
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
              heading="Stop checking VAT invoice rules by hand"
              body={`${APP_NAME} generates compliant UK HMRC and EU VAT PDF invoices, sequential Credit Notes, packing slips, and VAT Summary CSV exports automatically — $9 USD/month flat, unlimited orders, zero customer PII stored at rest.`}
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
