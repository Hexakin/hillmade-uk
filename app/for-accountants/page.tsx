import Link from "next/link";
import { SiteNav } from "@/components/shopify/SiteNav";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import {
  APP_NAME,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  PRICING,
  SHOPIFY_SITE_URL,
  STUDIO_NAME,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
  shopifyUrl,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: `For Bookkeepers & Accountants — ${APP_NAME}`,
  description:
    "Inspect real UK/EU Shopify VAT invoice PDFs, a sequential refund Credit Note (CN-1001), and the exact 17-column Excel-safe VAT Summary CSV schema built to complement Xero, FreeAgent, QuickBooks, A2X, and Link My Books.",
  path: "/for-accountants",
});

const SAMPLE_DOWNLOADS = [
  {
    badge: "PDF · UK Domestic",
    title: "Multi-rate UK VAT Invoice",
    description:
      "Modern A4 layout mixing 20% standard, 5% reduced, and 0% zero-rated items with a per-rate HMRC VAT summary table.",
    href: "/samples/flatrate-vat-invoices/invoice-modern-uk-multirate.pdf",
    filename: "invoice-modern-uk-multirate.pdf",
  },
  {
    badge: "PDF · EU + Unicode",
    title: "German EU VAT Invoice (Unicode)",
    description:
      "German labels paired with Polish diacritics rendered cleanly via bundled Noto Sans Unicode TTF fonts.",
    href: "/samples/flatrate-vat-invoices/invoice-de-unicode-letter.pdf",
    filename: "invoice-de-unicode-letter.pdf",
  },
  {
    badge: "PDF · Refund Audit Trail",
    title: "Sequential Credit Note (CN-1001)",
    description:
      "Partial UK refund Credit Note with atomic CN-series numbering linked back to the original invoice number.",
    href: "/samples/flatrate-vat-invoices/credit-note-uk-refund.pdf",
    filename: "credit-note-uk-refund.pdf",
  },
  {
    badge: "CSV · 17 Columns",
    title: "Sample VAT Summary CSV",
    description:
      "UTF-8 BOM, RFC-4180 CRLF, formula-injection-guarded CSV covering multi-rate UK, GB→EU export, Reverse Charge, GBP equivalent, and refunds.",
    href: "/samples/flatrate-vat-invoices/sample-vat-summary.csv",
    filename: "sample-vat-summary.csv",
  },
] as const;

const CSV_COLUMNS = [
  { index: 1, header: "Invoice Number", format: "String (e.g. INV-1001)", notes: "Sequential document ID assigned atomically per store order." },
  { index: 2, header: "Order Number", format: "String (e.g. #1042)", notes: "Shopify display order name for cross-checking payouts." },
  { index: 3, header: "Issue Date", format: "ISO date (YYYY-MM-DD)", notes: "Date the invoice number was first generated." },
  { index: 4, header: "Tax Point", format: "ISO date (YYYY-MM-DD)", notes: "Order processedAt date (falls back to createdAt)." },
  { index: 5, header: "Order Status", format: "String", notes: "CANCELLED if cancelledAt is set, otherwise Shopify financialStatus." },
  { index: 6, header: "Billing Country", format: "ISO code / name", notes: "Buyer billing country code (falls back to country name)." },
  { index: 7, header: "Shipping Country", format: "ISO code / name", notes: "Buyer shipping country code (falls back to country name)." },
  { index: 8, header: "Buyer VAT ID", format: "String (or blank)", notes: "Extracted B2B VAT registration ID when provided on the order." },
  { index: 9, header: "Tax Regime", format: "Enum string", notes: "Computed tax treatment: standard, gb_export, eu_reverse_charge, or non_vat." },
  { index: 10, header: "Currency", format: "3-letter uppercase", notes: "Order presentment/settlement currency code (e.g. GBP, EUR, USD)." },
  { index: 11, header: "Net Total", format: "Decimal (0.00)", notes: "Taxable net total after order discounts, excluding VAT." },
  { index: 12, header: "VAT Rates", format: "Comma list (e.g. 20%, 0%)", notes: "Unique VAT rate percentages applied; blank for non-VAT mode." },
  { index: 13, header: "VAT Total", format: "Decimal (0.00)", notes: "Total VAT charged across all applicable rate buckets." },
  { index: 14, header: "Duties", format: "Decimal (0.00)", notes: "Import duties separated cleanly so they are never mixed into VAT." },
  { index: 15, header: "Gross Total", format: "Decimal (0.00)", notes: "Total gross order value (net + VAT + duties)." },
  { index: 16, header: "GBP VAT Equivalent", format: "Decimal (0.00) or blank", notes: "Sterling VAT equivalent for UK foreign-currency orders (HMRC Notice 700, s.16.3)." },
  { index: 17, header: "Refunded", format: "Decimal (0.00)", notes: "Total refunded amount recorded on the Shopify order." },
] as const;

const ACCOUNTANT_FAQS = [
  {
    question: "Does 'FlatRate' mean HMRC's Flat Rate VAT Scheme?",
    answer:
      "No. 'FlatRate' refers strictly to our flat $9 USD/month ($89 USD/year) unlimited-order software pricing — not HMRC's Flat Rate Scheme for VAT. Standard-scheme VAT-registered businesses can issue multi-rate (0% / 5% / 20%) invoices, post-Brexit zero-rated GB→EU exports, intra-EU/NI (XI) Reverse Charge notices, and sequential Credit Notes.",
  },
  {
    question: "How does FlatRate VAT Invoices work alongside A2X or Link My Books?",
    answer:
      "A2X and Link My Books summarize Shopify payout settlements into Xero, FreeAgent, or QuickBooks journal entries for bank reconciliation. They do not generate customer-facing HMRC/EU VAT invoice PDFs or sequential refund Credit Notes. FlatRate handles that documentary evidence layer cleanly — without duplicating payout journals.",
  },
  {
    question: "How do clients meet HMRC's 6-year record-keeping rule if zero customer PII is stored?",
    answer:
      "FlatRate keeps sequential numbering mappings ((shop, orderId) → invoiceNumber and (shop, orderId, refundId) → creditNoteNumber) without storing buyer names, emails, or addresses at rest. At each quarter-end or year-end, merchants or bookkeepers export a Bulk PDF ZIP plus the 17-column VAT Summary CSV and archive them in their own practice vault (e.g. Xero/FreeAgent/SharePoint/Drive) for 6+ years — giving you immutable custody without third-party PII risk.",
  },
  {
    question: "Does FlatRate sync directly to Xero, FreeAgent, or QuickBooks via API in v1.0?",
    answer:
      "No — not in v1.0. Instead, it exports a clean, UTF-8 BOM, RFC-4180 VAT Summary CSV designed to open cleanly in Excel, Google Sheets, and accounting import templates without broken diacritics or formula-injection risks.",
  },
  {
    question: "Can I get direct answers on a client's VAT or refund edge case?",
    answer:
      `Yes. Email ${FOUNDER_NAME} directly at ${CONTACT_EMAIL} — no support tickets or partner portal gates. Happy to send custom test samples or talk through migrating a client off Legacy Order Printer before January 6, 2027.`,
  },
] as const;

const jsonLd = buildJsonLdGraph(
  {
    "@type": "WebPage",
    "@id": `${shopifyUrl("/for-accountants")}#webpage`,
    name: `For Bookkeepers & Accountants — ${APP_NAME}`,
    url: shopifyUrl("/for-accountants"),
    inLanguage: "en-GB",
    description:
      "Reference page for UK and EU Shopify bookkeepers and accountants using Xero, FreeAgent, QuickBooks, A2X, or Link My Books: sample PDFs, 17-column VAT Summary CSV schema, 6-year HMRC audit trail, and zero-PII GDPR posture.",
    publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
  },
  faqSchema(ACCOUNTANT_FAQS),
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "For Accountants & Bookkeepers", path: "/for-accountants" },
  ]),
);

export default function ForAccountantsPage() {
  return (
    <div className="hm-site">
      <JsonLdScript data={jsonLd} />
      <SiteNav />

      <main id="main" className="hm-main">
        {/* Hero */}
        <section className="hm-hero-compact">
          <div className="hm-container">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "For Accountants & Bookkeepers" },
              ]}
            />
            <span className="hm-eyebrow">
              For UK &amp; EU Shopify accounting practices · Xero · FreeAgent · QuickBooks
            </span>
            <h1 className="hm-h1-page">
              Clean VAT invoice packs your clients won&apos;t outgrow
            </h1>
            <p className="hm-lead">
              Recommend a predictable{" "}
              <strong>
                ${PRICING.monthlyUsd} USD/mo (${PRICING.annualUsd}/yr)
              </strong>{" "}
              unlimited Shopify invoicing app that produces proper HMRC &amp; EU VAT PDFs,
              sequential Credit Notes (<code>CN-1001</code>), Bulk ZIP archives, and an
              Excel-safe 17-column VAT Summary CSV — with zero customer PII stored at rest.
            </p>
            <div className="hm-btn-row">
              <a
                href="/samples/flatrate-vat-invoices/sample-vat-summary.csv"
                download
                className="hm-btn hm-btn-primary"
              >
                Download Sample VAT CSV
              </a>
              <a href={`mailto:${CONTACT_EMAIL}?subject=FlatRate%20VAT%20Invoices%20%E2%80%94%20Accountant%20Question`} className="hm-btn hm-btn-secondary">
                Email {FOUNDER_NAME} Directly
              </a>
            </div>
          </div>
        </section>

        {/* FlatRate naming clarification */}
        <section className="hm-section-sm">
          <div className="hm-container">
            <div className="hm-alert hm-alert-amber">
              <strong style={{ display: "block", marginBottom: "4px" }}>
                Important clarification for UK accountants: &ldquo;FlatRate&rdquo; means software
                pricing — NOT HMRC&apos;s Flat Rate VAT Scheme
              </strong>
              <span>
                The name <strong>{APP_NAME}</strong> refers solely to our flat{" "}
                <strong>
                  ${PRICING.monthlyUsd} USD/month (${PRICING.annualUsd} USD/year)
                </strong>{" "}
                unlimited-order pricing with zero automatic volume tier upgrades. The app is built
                for <strong>standard-scheme VAT-registered</strong> UK &amp; EU stores (0% / 5% /
                20% multi-rate breakdowns, post-Brexit GB→EU exports, intra-EU/NI <code>XI</code>{" "}
                Reverse Charge, foreign-currency GBP VAT equivalents, and non-VAT registered{" "}
                <code>INVOICE</code> mode).
              </span>
            </div>
          </div>
        </section>

        {/* 1-Click Sample Downloads */}
        <section className="hm-section" id="samples">
          <div className="hm-container">
            <div className="hm-section-head">
              <h2 className="hm-h2">Inspect real outputs before recommending to a client</h2>
              <p className="hm-body hm-muted">
                Every file below is generated directly by our production rendering engine using
                zero-PII sample orders — no email gate or Shopify login required.
              </p>
            </div>

            <div className="hm-grid-2">
              {SAMPLE_DOWNLOADS.map((sample) => (
                <article
                  key={sample.filename}
                  className="hm-card"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px" }}
                >
                  <div style={{ display: "grid", gap: "8px" }}>
                    <div>
                      <span
                        className={
                          sample.filename.endsWith(".csv")
                            ? "hm-badge hm-badge-emerald"
                            : "hm-badge hm-badge-slate"
                        }
                      >
                        {sample.badge}
                      </span>
                    </div>
                    <h3 className="hm-h3" style={{ margin: 0 }}>
                      {sample.title}
                    </h3>
                    <p className="hm-small" style={{ margin: 0 }}>
                      {sample.description}
                    </p>
                  </div>
                  <div className="hm-btn-row">
                    <a href={sample.href} download className="hm-btn hm-btn-secondary hm-btn-sm">
                      Download {sample.filename.endsWith(".csv") ? "CSV" : "PDF"}
                    </a>
                    {!sample.filename.endsWith(".csv") && (
                      <a
                        href={sample.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hm-btn hm-btn-ghost hm-btn-sm"
                      >
                        Open in tab
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 17-Column VAT Summary CSV Schema */}
        <section className="hm-section hm-section-alt" id="csv-schema">
          <div className="hm-container">
            <div className="hm-section-head">
              <h2 className="hm-h2">Exact 17-column VAT Summary CSV schema</h2>
              <p className="hm-body hm-muted">
                Every export matches the column order below verbatim. Files are encoded with a{" "}
                <strong>UTF-8 BOM</strong> (cleanly renders Polish, Czech, German, French, Greek,
                Turkish, and Nordic characters in Excel on Windows &amp; macOS), use strict{" "}
                <strong>RFC-4180 CRLF quoting</strong>, and prefix values starting with{" "}
                <code>=</code>, <code>+</code>, <code>-</code>, <code>@</code>, tab, or CR with an
                apostrophe to block spreadsheet formula injection.
              </p>
            </div>

            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th style={{ width: "52px" }}>#</th>
                    <th>CSV Column Header</th>
                    <th>Format</th>
                    <th>Accounting Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {CSV_COLUMNS.map((col) => (
                    <tr key={col.header}>
                      <td className="hm-small" style={{ fontWeight: 700 }}>
                        {col.index}
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <code className="hm-mono" style={{ fontWeight: 700 }}>
                          {col.header}
                        </code>
                      </td>
                      <td className="hm-small" style={{ whiteSpace: "nowrap" }}>
                        {col.format}
                      </td>
                      <td className="hm-small">{col.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* A2X / Link My Books + 6-Year HMRC Audit Trail */}
        <section className="hm-section">
          <div className="hm-container">
            <div className="hm-split">
              <article className="hm-card-lg" style={{ display: "grid", gap: "14px" }}>
                <span className="hm-badge hm-badge-emerald" style={{ width: "fit-content" }}>
                  Works alongside payout tools
                </span>
                <h2 className="hm-h2" style={{ margin: 0 }}>
                  How it complements A2X &amp; Link My Books
                </h2>
                <p className="hm-body">
                  <strong>A2X</strong> and <strong>Link My Books</strong> do one job brilliantly:
                  reconciling Shopify payout batches into summarised Xero, FreeAgent, or QuickBooks
                  journals. They do <strong>not</strong> generate customer-facing HMRC/EU VAT
                  invoices or sequential refund Credit Notes.
                </p>
                <ul className="hm-checklist">
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Zero duplicate ledger entries:</strong> FlatRate does not push
                      conflicting sales journals into Xero, FreeAgent, or QuickBooks (no live
                      accounting API sync in v1.0).
                    </span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Order-level backing evidence:</strong> Bulk ZIP PDFs + the 17-column
                      VAT Summary CSV give you transaction-level backup whenever HMRC asks to see
                      specific invoices behind an A2X or Link My Books summary.
                    </span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Clean refund paper trail:</strong> Partial and full Shopify refunds
                      get atomic sequential Credit Notes (<code>CN-1001</code>) linked back to the
                      original invoice instead of overwriting old PDFs.
                    </span>
                  </li>
                </ul>
              </article>

              <article className="hm-card-lg" style={{ display: "grid", gap: "14px" }}>
                <span className="hm-badge hm-badge-slate" style={{ width: "fit-content" }}>
                  HMRC &amp; GDPR posture
                </span>
                <h2 className="hm-h2" style={{ margin: 0 }}>
                  6-year HMRC audit trail with zero stored PII
                </h2>
                <p className="hm-body">
                  HMRC requires UK VAT-registered businesses to retain copies of VAT invoices,
                  credit notes, export proof, and VAT summaries for <strong>at least 6 years</strong>{" "}
                  (up to 10 years for certain EU OSS/IOSS records).
                </p>
                <ul className="hm-checklist">
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Zero customer PII stored at rest:</strong> Buyer names and billing/
                      shipping addresses are fetched read-only in memory from Shopify strictly to
                      render PDFs and discarded immediately (no emails or phone numbers queried).
                    </span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Sequential numbers preserved:</strong> Our database stores only{" "}
                      <code>(shop, orderId) → invoiceNumber</code> and{" "}
                      <code>(shop, orderId, refundId) → creditNoteNumber</code> so document
                      numbers never shift or duplicate.
                    </span>
                  </li>
                  <li>
                    <span className="hm-check-icon" aria-hidden="true">
                      ✓
                    </span>
                    <span>
                      <strong>Practice-owned archive workflow:</strong> Export the Bulk PDF ZIP +
                      VAT Summary CSV at each VAT quarter-end into your firm&apos;s own encrypted
                      vault (Xero/FreeAgent/SharePoint/Drive) so your client retains immutable
                      6-year custody even if they later switch Shopify apps.
                    </span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Honest v1.0 Limits & Useful Links */}
        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow hm-prose">
            <h2>Honest v1.0 scope (so you know before recommending)</h2>
            <p>
              To save your practice from recommending the wrong tool to the wrong client, here is
              exactly what v1.0 does <strong>not</strong> include:
            </p>
            <ul>
              <li>
                <strong>No direct SMTP PDF email attachments:</strong> customers download invoices
                via an HMAC-signed Shopify App Proxy link inside Shopify&apos;s native Order
                Confirmation email.
              </li>
              <li>
                <strong>No Peppol, ZUGFeRD, or Factur-X government e-invoicing submissions:</strong>{" "}
                if a client legally requires XML network e-invoicing today, recommend Sufio or a
                dedicated e-invoicing gateway.
              </li>
              <li>
                <strong>No live Xero / FreeAgent / QuickBooks API sync:</strong> use the clean
                17-column VAT Summary CSV alongside your existing A2X or Link My Books workflow.
              </li>
            </ul>

            <h3>Helpful tools to bookmark for your clients</h3>
            <ul>
              <li>
                <Link href="/tools/vat-invoice-checker">
                  Free UK &amp; EU VAT Invoice Rule Checker
                </Link>{" "}
                — copy-ready legal notices for GB, Northern Ireland (<code>XI</code>), post-Brexit
                exports, Reverse Charge, foreign-currency GBP VAT equivalents, and Credit Notes.
              </li>
              <li>
                <Link href="/tools/shopify-invoice-app-cost-calculator">
                  Shopify Invoice App Cost Calculator
                </Link>{" "}
                — compare 2026 annual USD costs across FlatRate, Order Printer Pro, Sufio, Vify, and
                Fordeer.
              </li>
              <li>
                <Link href="/guides/shopify-legacy-order-printer-migration">
                  Legacy Order Printer Sunset (Jan 6, 2027) Migration Guide
                </Link>{" "}
                — zero-code checklist for clients still on Shopify&apos;s retiring app.
              </li>
            </ul>

            <div className="hm-card" style={{ marginTop: "8px", display: "grid", gap: "10px" }}>
              <h3 style={{ margin: 0 }}>Direct founder contact for accounting firms</h3>
              <p className="hm-small" style={{ margin: 0 }}>
                Have a tricky client setup — mixed 0%/5%/20% orders, Northern Ireland{" "}
                <code>XI</code> exports, foreign-currency Shopify Markets orders, or switching from
                Order Printer Pro? Email {FOUNDER_NAME} directly at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> (no login or sales funnel;
                usually replies within 1 UK business day).
              </p>
              <div className="hm-btn-row">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=FlatRate%20VAT%20Invoices%20%E2%80%94%20Practice%20Inquiry`}
                  className="hm-btn hm-btn-primary hm-btn-sm"
                >
                  Email {CONTACT_EMAIL}
                </a>
                <Link href="/privacy" className="hm-btn hm-btn-secondary hm-btn-sm">
                  Read Zero-PII Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="hm-section">
          <div className="hm-container-narrow">
            <div className="hm-section-head">
              <h2 className="hm-h2">Accountant FAQ</h2>
              <p className="hm-body hm-muted">
                Common questions from UK and EU Shopify bookkeepers evaluating {APP_NAME} by{" "}
                {STUDIO_NAME}.
              </p>
            </div>
            <div className="hm-faq-list">
              {ACCOUNTANT_FAQS.map((faq) => (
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
              heading="A flat-rate invoicing app your clients will happily stay on"
              body={`${APP_NAME} costs $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr flat with unlimited orders, sequential Credit Notes, Bulk ZIP, and the 17-column VAT Summary CSV above.`}
              secondaryLabel="Calculate Client Savings"
              secondaryHref="/tools/shopify-invoice-app-cost-calculator"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
