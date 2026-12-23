import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { PricingSection } from "@/components/shopify/PricingSection";
import { SampleGallery } from "@/components/shopify/SampleGallery";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_IMAGES,
  APP_NAME,
  APP_STORE_IS_LIVE,
  CONTACT_EMAIL,
  CORE_FEATURES,
  HONEST_V1_LIMITS,
  PRICING,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
  SUNSET_DATE,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
  softwareAppSchema,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: "FlatRate VAT Invoices for Shopify — $9/mo Unlimited Orders",
  description:
    "Compliant UK HMRC and EU VAT PDF invoices, credit notes, packing slips, bulk ZIPs, and VAT CSV exports for Shopify. Flat $9 USD/mo or $89/yr, unlimited orders, zero customer PII stored.",
  path: "/flatrate-vat-invoices",
});

const PRODUCT_FAQS = [
  {
    question: "How does flat-rate pricing work as my store grows?",
    answer:
      "You pay a single flat price of $9 USD per month or $89 USD per year (two months free) through Shopify Managed Pricing, starting with a 14-day free trial. Order volume never triggers automatic plan upgrades — whether you process 50 orders a month or 50,000, the price stays identical.",
  },
  {
    question: "Which UK HMRC and EU VAT scenarios are handled automatically?",
    answer:
      "FlatRate VAT Invoices renders multi-rate VAT breakdowns (such as 0%, 5%, and 20% UK VAT), post-Brexit GB-to-EU zero-rated export notices, intra-EU and Northern Ireland (XI) B2B Reverse Charge notices, non-VAT-registered INVOICE documents, and foreign-currency GBP VAT equivalent callouts for UK sellers invoicing outside GBP.",
  },
  {
    question: "Does FlatRate VAT Invoices support partial and full refunds?",
    answer:
      "Yes. For refunded and partially refunded Shopify orders, you can generate atomic sequential credit notes (for example CN-1001) that reference the original invoice number and keep your accounting trail clean.",
  },
  {
    question: "What languages and character sets are included?",
    answer:
      "Six built-in EU language presets are included: English, German, French, Spanish, Italian, and Dutch, with optional JSON label overrides. Bundled Noto Sans Unicode TTF fonts render Polish, Czech, Romanian, Turkish, Greek, Nordic, and Cyrillic customer names and addresses cleanly without missing glyphs.",
  },
  {
    question: "What happens to customer data and privacy?",
    answer:
      "Zero customer PII is stored at rest. Buyer names and billing or shipping addresses are fetched live and read-only from Shopify strictly in memory to render PDFs, then discarded immediately. Email and phone fields are never queried. Only OAuth sessions, merchant branding settings, and sequential invoice/credit note numbering records are stored.",
  },
  {
    question: "Can I use it before installing to check VAT invoice rules?",
    answer:
      "Yes. Use our free UK & EU VAT Invoice Rule Checker on this site to see the recommended document title, legal notice wording, and mandatory fields for any GB, XI, or EU order scenario.",
  },
  {
    question: "Are there any features not included in v1.0?",
    answer:
      "Yes — we are transparent about scope. Version 1.0 uses a signed App Proxy download button in your Shopify order confirmation email rather than direct SMTP email attachments. It also does not include Peppol/ZUGFeRD e-invoicing network submission or live Xero/QuickBooks/FreeAgent sync (use the Excel-safe VAT Summary CSV export instead).",
  },
] as const;

const WORKFLOW_SPECS = [
  {
    title: "Templates & branding",
    items: [
      "3 zero-code layouts: Modern, Classic HMRC, and Bold",
      "PNG/JPG logo upload (up to 1 MB) and brand accent colour",
      "Automatic WCAG contrast check on header and accent text",
      "Debounced live PDF preview before you click Save",
    ],
  },
  {
    title: "VAT & numbering compliance",
    items: [
      "Configurable prefix and templates ({{PREFIX}}{{YYYY}}-{{MM}}-{{0001}})",
      "Atomic sequential numbering for invoices and credit notes",
      "Non-VAT registered mode (prints INVOICE without VAT columns)",
      "Duties, shipping, and discount reconciliation on PDF totals",
    ],
  },
  {
    title: "Exports & customer access",
    items: [
      "Packing slips with optional SKU column",
      "Bulk ZIP export (up to 50 PDFs per batch via GraphQL nodes)",
      "VAT Summary CSV (UTF-8 BOM, RFC-4180, formula-injection guard)",
      "Signed HMAC download links inside Shopify order emails",
    ],
  },
] as const;

export default function FlatRateVatInvoicesPage() {
  const jsonLd = buildJsonLdGraph(
    softwareAppSchema(),
    faqSchema(PRODUCT_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: APP_NAME, path: "/flatrate-vat-invoices" },
    ]),
  );

  return (
    <div className="hm-site">
      <JsonLdScript data={jsonLd} />
      <SiteNav />

      <main id="main" className="hm-main">
        <section className="hm-hero">
          <div className="hm-container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: APP_NAME },
              ]}
            />
            <div className="hm-hero-grid">
              <div>
                <div className="hm-eyebrow">
                  ${PRICING.monthlyUsd}/mo flat · Unlimited orders
                </div>
                <h1 className="hm-h1">
                  UK &amp; EU VAT invoices for Shopify without volume tier surprises
                </h1>
                <p className="hm-lead">
                  {APP_NAME} replaces brittle Liquid templates with a zero-code designer,
                  multi-rate HMRC &amp; EU VAT logic, sequential credit notes, packing slips,
                  bulk ZIP exports, and Excel-safe CSV summaries — all at one predictable price.
                </p>
                <div className="hm-btn-row">
                  <a
                    href={SHOPIFY_APP_URL}
                    className="hm-btn hm-btn-primary"
                    {...(APP_STORE_IS_LIVE ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {PRIMARY_CTA_LABEL}
                  </a>
                  <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-secondary">
                    Try Free VAT Rule Checker
                  </Link>
                </div>
                <ul className="hm-trust-row">
                  <li>
                    <span className="hm-dot" aria-hidden="true" />
                    {PRICING.trialDays}-day free trial
                  </li>
                  <li>
                    <span className="hm-dot" aria-hidden="true" />
                    Zero customer PII stored at rest
                  </li>
                  <li>
                    <span className="hm-dot" aria-hidden="true" />
                    6 EU languages + Unicode TTFs
                  </li>
                  <li>
                    <span className="hm-dot" aria-hidden="true" />
                    A4 &amp; US Letter
                  </li>
                </ul>
              </div>

              <div className="hm-hero-media">
                <img
                  src={APP_IMAGES.feature.src}
                  alt={APP_IMAGES.feature.alt}
                  width={APP_IMAGES.feature.width}
                  height={APP_IMAGES.feature.height}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="hm-sunset-strip" aria-label="Shopify Legacy Order Printer sunset notice">
          <div className="hm-container">
            <div className="hm-sunset-inner">
              <div className="hm-sunset-copy">
                <span className="hm-badge hm-badge-amber">Sunset: {SUNSET_DATE}</span>
                <span>
                  Moving off Shopify&apos;s <strong>Legacy Order Printer</strong>? Switch with
                  zero Liquid coding in under 10 minutes.
                </span>
              </div>
              <Link
                href="/guides/shopify-legacy-order-printer-migration"
                className="hm-btn hm-btn-secondary hm-btn-sm"
              >
                Read migration guide →
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section" id="samples">
          <div className="hm-container">
            <div className="hm-section-head">
              <span className="hm-eyebrow">Real PDF &amp; CSV Samples</span>
              <h2 className="hm-h2">Download real HMRC &amp; EU sample PDFs and VAT CSV</h2>
              <p className="hm-body">
                {APP_STORE_IS_LIVE
                  ? "Inspect real output generated directly by FlatRate VAT Invoices before starting your 14-day free trial."
                  : "Currently in Shopify App Store review — 1-click install goes live once approved. Download real sample PDFs and the 17-column VAT Summary CSV below."}
              </p>
            </div>

            <div className="hm-grid-4">
              <article className="hm-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <h3 className="hm-h3">UK Multi-Rate VAT Invoice</h3>
                  <p className="hm-body hm-muted">
                    Combined 0% and 20% HMRC VAT breakdown table, sequential numbering, and clean A4 layout.
                  </p>
                </div>
                <a
                  href="/samples/flatrate-vat-invoices/invoice-modern-uk-multirate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-btn hm-btn-secondary hm-btn-sm"
                >
                  Open UK VAT PDF ↗
                </a>
              </article>

              <article className="hm-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <h3 className="hm-h3">EU German Invoice + Unicode</h3>
                  <p className="hm-body hm-muted">
                    German labels with Polish diacritics rendered via bundled Noto Sans fonts and clean VAT summary.
                  </p>
                </div>
                <a
                  href="/samples/flatrate-vat-invoices/invoice-de-unicode-letter.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-btn hm-btn-secondary hm-btn-sm"
                >
                  Open EU Invoice PDF ↗
                </a>
              </article>

              <article className="hm-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <h3 className="hm-h3">Sequential Credit Note (CN-1001)</h3>
                  <p className="hm-body hm-muted">
                    Separate refund Credit Note cross-referencing the original VAT invoice number with negative VAT totals.
                  </p>
                </div>
                <a
                  href="/samples/flatrate-vat-invoices/credit-note-uk-refund.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hm-btn hm-btn-secondary hm-btn-sm"
                >
                  Open Credit Note PDF ↗
                </a>
              </article>

              <article className="hm-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 14 }}>
                <div>
                  <h3 className="hm-h3">Sample VAT Summary CSV</h3>
                  <p className="hm-body hm-muted">
                    17-column Excel-safe CSV (UTF-8 BOM, RFC-4180) covering UK multi-rate, GB→EU export, Reverse Charge, and refunds.
                  </p>
                </div>
                <a
                  href="/samples/flatrate-vat-invoices/sample-vat-summary.csv"
                  download="sample-vat-summary.csv"
                  className="hm-btn hm-btn-secondary hm-btn-sm"
                >
                  Download Sample CSV ↓
                </a>
              </article>
            </div>

            <div className="hm-btn-row" style={{ marginTop: 22 }}>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("FlatRate VAT Invoices - Launch Notice")}`}
                className="hm-btn hm-btn-primary"
              >
                Email Jonathan for launch ping
              </a>
              <Link href="/for-accountants" className="hm-btn hm-btn-secondary">
                For Bookkeepers &amp; Accountants
              </Link>
              <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-btn hm-btn-secondary">
                Compare App Costs
              </Link>
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-secondary">
                Try Free VAT Rule Checker
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container">
            <div className="hm-section-head">
              <h2 className="hm-h2">Built for UK &amp; EU merchants and their accountants</h2>
              <p className="hm-body">
                Every feature in v1.0 focuses on clean, audit-ready PDFs and fast bookkeeping
                exports without bloated dashboards or hidden per-order fees.
              </p>
            </div>

            <div className="hm-grid-3">
              {CORE_FEATURES.map((feature) => (
                <article key={feature.title} className="hm-card">
                  <h3 className="hm-h3">{feature.title}</h3>
                  <p className="hm-body hm-muted">{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container">
            <SampleGallery
              heading="Real PDF output — zero mockups"
              subheading="Every screenshot below is rendered directly by the FlatRate VAT Invoices PDF engine using bundled Noto Sans Unicode fonts."
            />
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container">
            <div className="hm-section-head">
              <h2 className="hm-h2">Everything included in v1.0</h2>
              <p className="hm-body">
                Configure once in the embedded Shopify Admin designer and generate accurate
                documents on demand from any order or refund.
              </p>
            </div>

            <div className="hm-grid-3">
              {WORKFLOW_SPECS.map((group) => (
                <article key={group.title} className="hm-card">
                  <h3 className="hm-h3">{group.title}</h3>
                  <ul className="hm-checklist" style={{ marginTop: 12 }}>
                    {group.items.map((item) => (
                      <li key={item}>
                        <span className="hm-check-icon" aria-hidden="true">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container">
            <div className="hm-split">
              <div className="hm-card-lg">
                <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
                  Privacy by architecture
                </div>
                <h2 className="hm-h2">Zero customer PII stored at rest</h2>
                <p className="hm-body" style={{ marginBottom: 16 }}>
                  Many invoicing apps sync and warehouse your entire order history and customer
                  directory on third-party servers. {APP_NAME} takes the opposite approach.
                </p>
                <ul className="hm-checklist">
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      Buyer names and billing/shipping addresses are fetched live read-only
                      from Shopify strictly in memory to render PDFs and discarded immediately.
                    </span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>Customer email and phone fields are never queried by the app.</span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      Our database stores only OAuth sessions, merchant branding settings, and
                      sequential mappings: <code>(shop, orderId) → invoiceNumber</code> and{" "}
                      <code>(shop, orderId, refundId) → creditNoteNumber</code>.
                    </span>
                  </li>
                </ul>
                <p className="hm-small" style={{ marginTop: 16 }}>
                  Read the full technical posture on our{" "}
                  <Link href="/privacy" className="hm-link">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="hm-card-lg">
                <div className="hm-badge hm-badge-slate" style={{ marginBottom: 14 }}>
                  Honest v1.0 scope
                </div>
                <h2 className="hm-h2">What isn&apos;t in v1.0 (yet)</h2>
                <p className="hm-body" style={{ marginBottom: 16 }}>
                  We want you to pick the right tool before installing. Here are the three
                  capabilities deliberately outside our v1.0 release:
                </p>
                <ul className="hm-list">
                  {HONEST_V1_LIMITS.map((limit) => (
                    <li key={limit}>{limit}</li>
                  ))}
                </ul>
                <p className="hm-small" style={{ marginTop: 16 }}>
                  Comparing options? See our fair comparisons against{" "}
                  <Link href="/compare/order-printer-pro-alternative" className="hm-link">
                    Order Printer Pro
                  </Link>{" "}
                  and{" "}
                  <Link href="/compare/sufio-alternative" className="hm-link">
                    Sufio
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container">
            <PricingSection
              heading="One honest flat rate — unlimited orders"
              subheading="Start with a 14-day free trial via Shopify Managed Pricing. Cancel anytime by uninstalling the app."
              showLimits={false}
            />
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <div className="hm-section-head">
              <h2 className="hm-h2">Frequently asked questions</h2>
              <p className="hm-body">
                Straight answers on pricing, VAT handling, privacy, and refunds.
              </p>
            </div>
            <div className="hm-faq-list">
              {PRODUCT_FAQS.map((item) => (
                <details key={item.question} className="hm-faq-item">
                  <summary>{item.question}</summary>
                  <div className="hm-faq-answer">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container">
            <InstallCta
              heading="Ready for predictable VAT invoicing on Shopify?"
              body="Try FlatRate VAT Invoices free for 14 days. Keep every order covered at $9 USD/mo or $89 USD/yr — no volume tier shocks."
              primaryLabel="Install on Shopify App Store"
              secondaryLabel="Read Support & Setup FAQ"
              secondaryHref="/support"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
