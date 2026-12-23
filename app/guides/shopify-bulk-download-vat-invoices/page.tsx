import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_NAME,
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
  title: "How to Bulk Download VAT Invoices & Export CSVs from Shopify",
  description:
    "Step-by-step guide to exporting accountant-ready Bulk ZIP invoice packs and Excel-safe UTF-8 BOM RFC-4180 VAT Summary CSVs from Shopify — without conflicting invoice sequences.",
  path: "/guides/shopify-bulk-download-vat-invoices",
  type: "article",
  publishedTime: "2026-12-23T00:00:00Z",
  modifiedTime: "2026-12-23T00:00:00Z",
});

const BULK_FAQS = [
  {
    question: "Can Shopify bulk download VAT invoice PDFs natively?",
    answer:
      "No. Shopify's native admin interface only lets you open and download VAT invoices one order at a time. To hand a bookkeeper a complete quarterly folder of PDFs as a ZIP archive, you need a dedicated invoicing app.",
  },
  {
    question: "Why does the VAT Summary CSV include a UTF-8 BOM?",
    answer:
      "Microsoft Excel on Windows and macOS often misreads accented European characters (such as Müller, Łódź, or François) when opening plain UTF-8 CSV files. Prefixing the file with a UTF-8 Byte Order Mark (BOM) ensures Excel decodes every EU name, currency symbol, and header cleanly on double-click.",
  },
  {
    question: "What protects spreadsheets from CSV formula injection?",
    answer:
      "Any text cell beginning with =, +, -, @, tab, or carriage return is automatically prefixed with a single quote (') alongside strict RFC-4180 quoting so Excel, Google Sheets, or LibreOffice never executes untrusted order text as a formula.",
  },
  {
    question: "How do I avoid conflicting invoice sequences when switching from native Shopify invoices?",
    answer:
      "Pick a single system of record from a clean cutover date (such as the start of a VAT quarter). Archive previously issued native PDFs, stop issuing native invoices for new orders, and set your app's starting prefix/number so the new sequence continues cleanly without overlaps or duplicates.",
  },
  {
    question: "Does FlatRate VAT Invoices sync directly to Xero, FreeAgent, or QuickBooks?",
    answer:
      "Not via live API sync in v1.0. FlatRate focuses on clean Bulk ZIP PDF archives and a 17-column Excel-safe VAT Summary CSV designed to complement payout tools like A2X or Link My Books. Direct SMTP PDF attachments and Peppol/ZUGFeRD XML e-invoicing are also outside v1.0 scope.",
  },
] as const;

const CSV_COLUMNS = [
  { num: 1, name: "Invoice Number", note: "Sequential invoice reference (e.g. INV-1001)" },
  { num: 2, name: "Order Number", note: "Shopify order name (e.g. #1042)" },
  { num: 3, name: "Issue Date", note: "ISO YYYY-MM-DD invoice date" },
  { num: 4, name: "Tax Point", note: "Processed/created order date (YYYY-MM-DD)" },
  { num: 5, name: "Order Status", note: "CANCELLED or Shopify financial status" },
  { num: 6, name: "Billing Country", note: "ISO country code from billing address" },
  { num: 7, name: "Shipping Country", note: "ISO country code from shipping address" },
  { num: 8, name: "Buyer VAT ID", note: "Extracted B2B VAT ID (if provided)" },
  { num: 9, name: "Tax Regime", note: "standard, gb_export, eu_reverse_charge, or non_vat" },
  { num: 10, name: "Currency", note: "Three-letter ISO currency code" },
  { num: 11, name: "Net Total", note: "Net amount excluding VAT (2 decimals)" },
  { num: 12, name: "VAT Rates", note: "Distinct rate percentages (e.g. 0%, 20%)" },
  { num: 13, name: "VAT Total", note: "Total VAT charged (2 decimals)" },
  { num: 14, name: "Duties", note: "Order duties total (2 decimals)" },
  { num: 15, name: "Gross Total", note: "Total payable including VAT and duties" },
  { num: 16, name: "GBP VAT Equivalent", note: "HMRC GBP VAT figure for non-GBP UK orders" },
  { num: 17, name: "Refunded", note: "Total refunded amount recorded on the order" },
] as const;

export default function ShopifyBulkDownloadGuidePage() {
  const jsonLd = buildJsonLdGraph(
    {
      "@type": "Article",
      headline: "How to Bulk Download VAT Invoices & Export CSVs from Shopify",
      description:
        "Accountant-ready workflow for exporting Bulk ZIP PDF archives and Excel-safe 17-column UTF-8 BOM RFC-4180 VAT Summary CSVs from Shopify without conflicting invoice sequences.",
      author: {
        "@type": "Person",
        name: FOUNDER_NAME,
        url: shopifyUrl("/about"),
      },
      publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
      mainEntityOfPage: shopifyUrl("/guides/shopify-bulk-download-vat-invoices"),
    },
    faqSchema(BULK_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Bulk Download & CSV Guide", path: "/guides/shopify-bulk-download-vat-invoices" },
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
                { label: "Guides" },
                { label: "Bulk Download & VAT CSV" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              Accountant-ready exports · {STUDIO_NAME}
            </div>
            <h1 className="hm-h1-page">
              How to bulk download VAT invoices &amp; export VAT Summary CSVs from Shopify
            </h1>
            <p className="hm-lead">
              Quarter-end VAT returns shouldn&apos;t mean clicking &ldquo;Download PDF&rdquo; 400
              times. Here is how to build clean Bulk ZIP archives, export an Excel-safe{" "}
              <strong>17-column VAT Summary CSV</strong>, and avoid conflicting invoice sequences
              with native Shopify VAT invoices.
            </p>
            <div className="hm-btn-row">
              <Link href="/for-accountants" className="hm-btn hm-btn-primary">
                Download Sample CSV &amp; PDFs
              </Link>
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary">
                See {APP_NAME} Overview
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <h2>1. Why Shopify&apos;s native admin cannot do quarter-end handoffs</h2>
            <p>
              Shopify lets you export a basic orders CSV, and it lets you download individual
              native VAT invoice PDFs one order at a time. It does <em>not</em> package PDFs into
              a ZIP file, group multi-rate VAT with HMRC GBP equivalents in a structured CSV, or
              export sequential refund Credit Notes.
            </p>

            <h2>2. What an accountant-ready Bulk ZIP &amp; CSV pack looks like</h2>
            <ul className="hm-checklist">
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>One Bulk ZIP per period:</strong> batched GraphQL reads fetch selected
                  orders reliably and render individual PDFs named by invoice number so your
                  bookkeeper can search or archive them for HMRC&apos;s 6-year retention window.
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>UTF-8 BOM + RFC-4180 CSV formatting:</strong> opens directly in Excel
                  (Windows &amp; macOS) without mangling European accents, commas inside addresses,
                  or currency symbols.
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>Formula-injection guard:</strong> strips executable risk by escaping
                  leading <code>= + - @</code> characters before spreadsheet import.
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  <strong>Zero customer PII at rest in the CSV:</strong> notice our 17 columns
                  contain no buyer names, street addresses, emails, or phone numbers — just tax
                  accounting identifiers and totals.
                </span>
              </li>
            </ul>

            <h2>3. The 17-column VAT Summary CSV schema</h2>
            <p>
              Every column below matches the live CSV exported by{" "}
              <Link href="/flatrate-vat-invoices" className="hm-link">
                {APP_NAME}
              </Link>{" "}
              (inspect the real sample file on{" "}
              <Link href="/for-accountants" className="hm-link">
                For Accountants
              </Link>
              ):
            </p>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Column header</th>
                    <th>What it captures</th>
                  </tr>
                </thead>
                <tbody>
                  {CSV_COLUMNS.map((col) => (
                    <tr key={col.num}>
                      <td>{col.num}</td>
                      <td>
                        <strong>{col.name}</strong>
                      </td>
                      <td>{col.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>4. Avoiding conflicting invoice sequences with native Shopify invoices</h2>
            <div className="hm-alert hm-alert-amber">
              <strong>One sequence per store:</strong> Never generate native Shopify VAT invoices
              and third-party app invoices for overlapping orders. Issuing two different invoice
              numbers for the same sale breaks sequential audit compliance.
            </div>
            <p>Follow this clean 3-step cutover:</p>
            <ol>
              <li>
                <strong>Archive past native PDFs first:</strong> Finish downloading any prior
                native Shopify invoices you issued before your cutover date (ideally the 1st of a
                new month or VAT quarter).
              </li>
              <li>
                <strong>Disable dual issuance:</strong> Stop sharing native Shopify invoice
                downloads once your cutover date starts, and place a single signed download link
                in Shopify&apos;s order confirmation email template.
              </li>
              <li>
                <strong>Match your prefix &amp; starting number:</strong> Configure a distinct
                prefix or next integer (for example <code>INV-2026-0001</code> or continuing from
                your last issued number) before running your first Bulk ZIP.
              </li>
            </ol>

            <div className="hm-alert hm-alert-emerald">
              <strong>Honest v1.0 scope:</strong> {APP_NAME} exports Bulk ZIP archives and
              Excel-safe VAT Summary CSV files designed to sit cleanly alongside payout tools like
              A2X or Link My Books. In v1.0 there is no live Xero/FreeAgent/QuickBooks API sync,
              no direct SMTP PDF email attachments (uses signed App Proxy links), and no
              Peppol/ZUGFeRD XML e-invoicing.
            </div>

            <h2>Related tools &amp; guides</h2>
            <ul>
              <li>
                Check every app&apos;s export limits and pricing in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
                .
              </li>
              <li>
                Verify invoice wording across GB, NI (<code>XI</code>), and EU orders in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
                .
              </li>
              <li>
                Review built-in limits in{" "}
                <Link href="/compare/shopify-native-vat-invoices" className="hm-link">
                  Shopify Native VAT Invoices vs {APP_NAME}
                </Link>
                .
              </li>
            </ul>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              Bulk export &amp; CSV FAQ
            </h2>
            <div className="hm-faq-list">
              {BULK_FAQS.map((item) => (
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
              heading="Hand your bookkeeper a clean pack in two clicks"
              body={`Bulk ZIP PDF archives + Excel-safe 17-column VAT Summary CSV included on ${APP_NAME} — flat $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr, unlimited orders.`}
              secondaryLabel="Open Accountant Resources"
              secondaryHref="/for-accountants"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
