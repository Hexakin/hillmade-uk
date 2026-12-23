import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_NAME,
  APP_SUPPORT_URL,
  CONTACT_EMAIL,
  STUDIO_NAME,
  SUNSET_DATE,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: `Support & Setup FAQ — ${APP_NAME}`,
  description:
    "Direct email support from Hillmade (UK) — 1 business day response target. Setup guides, email link help, non-VAT mode, credit notes, and Legacy Order Printer migration FAQ.",
  path: "/support",
});

const SUPPORT_FAQS = [
  {
    question: "How do I get started after installing?",
    answer:
      "Open Designer in the app navigation, enter your legal company name, business address, seller country, and VAT number (or turn off VAT-registered mode for standard non-VAT invoices), then click Save. Head to Orders to download invoices, packing slips, credit notes, bulk ZIPs, or VAT CSV summaries.",
  },
  {
    question: "How do customers download their own PDF invoice?",
    answer:
      "Open Email Link Setup inside the app and copy the ready-made Liquid button snippet into Shopify Admin → Settings → Notifications → Order Confirmation. Each button includes a unique HMAC-signed token bound to that exact order so customers can only open their own invoice.",
  },
  {
    question: "Are PDFs emailed automatically as attachments?",
    answer:
      "Version 1.0 uses a signed download button inside Shopify's order confirmation email rather than direct PDF attachments. This keeps your store's email deliverability clean and ensures zero customer PII is stored on our servers.",
  },
  {
    question: "Do you support non-VAT-registered UK businesses?",
    answer:
      "Yes. Disable the VAT registered toggle in the Designer to generate standard INVOICE PDFs with VAT columns, tax breakdowns, and reverse-charge notices hidden automatically.",
  },
  {
    question: "How are refunds and credit notes handled?",
    answer:
      "For refunded and partially refunded orders, you can generate sequential credit notes (e.g. CN-1001) that reference the original invoice number, keeping your accounting audit trail intact.",
  },
  {
    question: "What languages and paper sizes are supported?",
    answer:
      "Full Unicode Noto Sans TTF fonts support European characters across English, Deutsch, Français, Español, Italiano, and Nederlands presets, with both A4 and US Letter paper sizes included on the flat-rate plan.",
  },
  {
    question: "Why doesn't Shopify's 'Send test' email button download a real PDF?",
    answer:
      "Shopify's generic Send test email uses a mock placeholder order that does not exist in your store's Admin API. Use the 1-click signed test link inside Email Link Setup in the app to verify PDF rendering against a real recent order.",
  },
] as const;

export default function SupportPage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(SUPPORT_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Support", path: "/support" },
    ]),
  );

  return (
    <div className="hm-site">
      <JsonLdScript data={jsonLd} />
      <SiteNav />

      <main id="main" className="hm-main">
        <section className="hm-hero-compact">
          <div className="hm-container-narrow">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Support & Setup FAQ" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              1 business day reply target
            </div>
            <h1 className="hm-h1-page">Support &amp; Setup FAQ</h1>
            <p className="hm-lead">
              Direct email support from {STUDIO_NAME} in the UK. Aligned with{" "}
              <a
                href={APP_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hm-link"
              >
                invoices.hillmade.uk/support
              </a>
              .
            </p>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow" style={{ display: "grid", gap: 24 }}>
            <div className="hm-card-lg" style={{ borderColor: "#99f6e4", background: "#f0fdfa" }}>
              <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                Need help with setup, VAT formatting, or an invoice template?
              </div>
              <div style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: 6 }}>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hm-link">
                  {CONTACT_EMAIL}
                </a>
              </div>
              <p className="hm-small" style={{ marginTop: 10 }}>
                Helpful tip: Include your <code className="hm-mono">.myshopify.com</code> domain
                and template style (Modern, Classic HMRC, or Bold). We aim to respond within{" "}
                <strong>1 business day</strong>. Please <strong>never</strong> email customer
                names, emails, or addresses.
              </p>
            </div>

            <div className="hm-alert hm-alert-amber">
              <strong>Migrating from Legacy Order Printer (Sunset: {SUNSET_DATE}):</strong>{" "}
              You don&apos;t need to rewrite Liquid or HTML templates. Read our{" "}
              <Link href="/guides/shopify-legacy-order-printer-migration" className="hm-link">
                3-step zero-code migration guide
              </Link>{" "}
              to switch safely before the deadline.
            </div>

            <div>
              <h2 className="hm-h2" style={{ marginBottom: 16 }}>
                Frequently Asked Questions
              </h2>
              <div className="hm-faq-list">
                {SUPPORT_FAQS.map((item) => (
                  <details key={item.question} className="hm-faq-item">
                    <summary>{item.question}</summary>
                    <div className="hm-faq-answer">{item.answer}</div>
                  </details>
                ))}
              </div>
            </div>

            <div className="hm-grid-2">
              <Link href="/tools/vat-invoice-checker" className="hm-card hm-card-link">
                <span className="hm-badge hm-badge-emerald">Free tool</span>
                <h3 className="hm-h3">UK &amp; EU VAT Rule Checker</h3>
                <p className="hm-small">
                  Check the right document title, legal notice, and HMRC fields for any order.
                </p>
              </Link>
              <Link href="/guides/shopify-uk-eu-vat-invoice-requirements" className="hm-card hm-card-link">
                <span className="hm-badge hm-badge-slate">Guide</span>
                <h3 className="hm-h3">UK &amp; EU VAT Requirements</h3>
                <p className="hm-small">
                  HMRC fields, multi-rate tax summaries, GB→EU exports, and Reverse Charge rules.
                </p>
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container">
            <InstallCta
              heading="Still comparing Shopify invoice apps?"
              body="Install FlatRate VAT Invoices free for 14 days — $9 USD/mo or $89 USD/yr flat, unlimited orders."
              secondaryLabel="View Pricing & Features"
              secondaryHref="/flatrate-vat-invoices"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
