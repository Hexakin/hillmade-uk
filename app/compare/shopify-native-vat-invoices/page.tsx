import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_NAME,
  APP_STORE_IS_LIVE,
  PRICING,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: "Shopify Native VAT Invoices vs FlatRate VAT Invoices (2026 Comparison)",
  description:
    "Honest look at where Shopify's built-in VAT invoices work fine and where UK/EU stores hit hard limits — no bulk ZIP, no partial-refund Credit Notes, no custom INV- prefixes, Store email printed, and no GBP equivalent.",
  path: "/compare/shopify-native-vat-invoices",
});

const NATIVE_FAQS = [
  {
    question: "Can I bulk download Shopify's native VAT invoices as a ZIP file?",
    answer:
      "No. Shopify's native VAT invoices must be opened and downloaded individually inside each order page. For a quarterly UK VAT return or monthly EU bookkeeping pack covering hundreds of orders, there is no built-in bulk ZIP archive or VAT Summary CSV export.",
  },
  {
    question: "Does Shopify generate sequential Credit Notes for partial refunds?",
    answer:
      "No. Shopify records refund transactions inside the order timeline, but native VAT invoices do not issue a separate, atomically numbered Credit Note (for example CN-1001) referencing the original invoice number for partial or full refunds.",
  },
  {
    question: "Why does Shopify's native invoice print my store contact email instead of a legal footer?",
    answer:
      "Native Shopify VAT invoices pull directly from your Shopify Admin Store details and offer rigid, minimal formatting. They display your store's default contact email with limited control over custom seller fields, company registration formatting, or template layouts.",
  },
  {
    question: "Do Shopify native invoices show HMRC's required GBP VAT equivalent on EUR or USD orders?",
    answer:
      "No. When a UK VAT-registered store sells in EUR, USD, or another foreign currency through Shopify Markets, HMRC requires the total VAT payable to also appear in pounds sterling (GBP). Native templates do not print a dedicated GBP VAT equivalent callout.",
  },
  {
    question: "When should I stick with Shopify's native VAT invoices instead of installing an app?",
    answer:
      "If you only process a handful of straightforward domestic orders each month, rarely issue partial refunds, sell strictly in GBP, and do not mind downloading PDFs one by one, Shopify's free built-in VAT invoices can be enough.",
  },
  {
    question: "Can FlatRate VAT Invoices send direct SMTP PDF attachments or Peppol XML e-invoices?",
    answer:
      "Not in v1.0. Customers download their PDF through a signed HMAC-verified App Proxy link pasted into your Shopify order confirmation email. Peppol, ZUGFeRD, Factur-X XML e-invoicing, and live Xero/FreeAgent API sync are outside v1.0 scope — accounting handoff uses an Excel-safe VAT Summary CSV.",
  },
] as const;

export default function ShopifyNativeVatInvoicesPage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(NATIVE_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Shopify Native VAT Invoices", path: "/compare/shopify-native-vat-invoices" },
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
                { label: "Compare" },
                { label: "Shopify Native VAT Invoices" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              2026 workflow comparison · Honest guide
            </div>
            <h1 className="hm-h1-page">
              Shopify native VAT invoices vs {APP_NAME}: when built-in stops being enough
            </h1>
            <p className="hm-lead">
              Shopify&apos;s built-in VAT invoices are free and zero-setup for simple domestic
              orders. Once you deal with partial refunds, foreign currencies, quarterly accountant
              handoffs, or custom <code>INV-</code> numbering, the rigid native output breaks down
              fast.
            </p>
            <div className="hm-btn-row">
              <a
                href={SHOPIFY_APP_URL}
                className="hm-btn hm-btn-primary"
                {...(APP_STORE_IS_LIVE ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {APP_STORE_IS_LIVE ? `Try ${APP_NAME} Free for ${PRICING.trialDays} Days` : PRIMARY_CTA_LABEL}
              </a>
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-secondary">
                Check Your VAT Invoice Rules
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-amber">
              <strong>Important numbering warning:</strong> Do not issue native Shopify VAT
              invoices and app-generated invoices simultaneously for the same orders — running two
              separate numbering series creates duplicate or conflicting invoice sequences for
              your bookkeeper.
            </div>

            <h2>6 practical limits of Shopify&apos;s native VAT invoices</h2>
            <p>
              Built-in invoice generation in Shopify Admin helps new stores print a quick PDF
              without installing an app. For UK and EU VAT-registered stores running real
              bookkeeping workflows, these six gaps show up quickly:
            </p>
            <div className="hm-grid-2">
              <article className="hm-card">
                <h3 className="hm-h3">1. No bulk ZIP download</h3>
                <p className="hm-small">
                  Every invoice has to be downloaded order by order. Exporting 200 or 2,000 PDFs
                  for a quarter-end VAT review or HMRC check means hours of manual clicking.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">2. No sequential Credit Notes for refunds</h3>
                <p className="hm-small">
                  Partial and full refunds do not produce an unbroken, separately numbered Credit
                  Note (such as <code>CN-1001</code>) linked back to the original invoice number.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">3. No custom INV- prefix or date templates</h3>
                <p className="hm-small">
                  You cannot define custom prefixes or year/month patterns such as{" "}
                  <code>{`{{PREFIX}}{{YYYY}}-{{MM}}-{{0001}}`}</code> to match an existing
                  accountant sequence when migrating from another platform.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">4. Prints your Store email</h3>
                <p className="hm-small">
                  Native invoices pull the store&apos;s default contact email directly onto the
                  document with no clean layout toggle to keep public PDFs strictly focused on
                  your legal seller address and registration numbers.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">5. No GBP VAT equivalent on foreign currencies</h3>
                <p className="hm-small">
                  If a UK VAT-registered seller charges in EUR or USD via Shopify Markets, HMRC
                  requires total VAT payable in pounds sterling (GBP). Native templates omit that
                  dedicated callout.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">6. Rigid layout &amp; limited EU polish</h3>
                <p className="hm-small">
                  No template picker, no brand colour controls with contrast protection, no custom
                  JSON label overrides, and no Excel-safe VAT Summary CSV export alongside PDFs.
                </p>
              </article>
            </div>

            <h2>Side-by-side comparison</h2>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>Shopify native VAT invoices</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Price</strong>
                    </td>
                    <td className="hm-table-yes">Free (built in)</td>
                    <td className="hm-table-highlight">
                      Flat ${PRICING.monthlyUsd} USD/mo or ${PRICING.annualUsd} USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk ZIP PDF download</strong>
                    </td>
                    <td className="hm-table-no">No — one order at a time</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included — batched Bulk ZIP export
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sequential Credit Notes (partial &amp; full refunds)</strong>
                    </td>
                    <td className="hm-table-no">No separate CN sequence</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included — atomic <code>CN-1001</code> linked to original invoice
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Custom prefix &amp; numbering format</strong>
                    </td>
                    <td className="hm-table-no">No custom <code>INV-</code> token patterns</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Yes — custom prefix &amp; <code>{`{{YYYY}}-{{MM}}-{{0001}}`}</code> tokens
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Store contact email printed on PDF</strong>
                    </td>
                    <td className="hm-table-no">Always pulls Store email</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Clean seller block (no customer email/phone queried either)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Foreign-currency GBP VAT equivalent</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Automatic HMRC GBP VAT equivalent callout
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Templates &amp; branding</strong>
                    </td>
                    <td className="hm-table-no">Rigid single layout</td>
                    <td className="hm-table-yes hm-table-highlight">
                      3 zero-code templates (Modern, Classic HMRC, Bold), logo &amp; WCAG colours
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>EU languages &amp; Unicode scripts</strong>
                    </td>
                    <td>Basic system locale</td>
                    <td className="hm-table-yes hm-table-highlight">
                      6 EU languages + custom JSON overrides + Noto Sans Unicode TTF
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Excel-safe VAT Summary CSV</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-yes hm-table-highlight">
                      17-column UTF-8 BOM RFC-4180 CSV with formula-injection guard
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Packing slips</strong>
                    </td>
                    <td>Separate native document setup</td>
                    <td className="hm-table-yes hm-table-highlight">Included</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer self-serve PDF link</strong>
                    </td>
                    <td>Manual / limited</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Signed HMAC-verified App Proxy link in Shopify order emails
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PII stored at rest</strong>
                    </td>
                    <td>Stored inside Shopify</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero customer PII stored at rest (live in-memory rendering)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Direct SMTP PDF attachments / Peppol XML</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Live Xero / FreeAgent API sync</strong>
                    </td>
                    <td className="hm-table-no">No (requires connector app)</td>
                    <td className="hm-table-no hm-table-highlight">
                      CSV export only in v1.0
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Honest verdict: when Shopify&apos;s native invoices are enough</h2>
            <div className="hm-split">
              <div className="hm-card">
                <h3 className="hm-h3">Stick with Shopify native if…</h3>
                <ul className="hm-list">
                  <li>You process very few orders a month and rarely need PDF downloads.</li>
                  <li>All sales are in a single domestic currency (no EUR/USD from a UK store).</li>
                  <li>You almost never issue partial refunds requiring separate Credit Notes.</li>
                  <li>You are happy with a rigid layout and printing your default Store email.</li>
                  <li>Your accountant does not ask for a quarterly ZIP folder or VAT Summary CSV.</li>
                </ul>
              </div>
              <div className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <h3 className="hm-h3">Switch to {APP_NAME} if…</h3>
                <ul className="hm-list">
                  <li>
                    Your bookkeeper wants one clean Bulk ZIP archive plus an Excel-safe{" "}
                    <Link href="/for-accountants" className="hm-link">
                      17-column VAT Summary CSV
                    </Link>
                    .
                  </li>
                  <li>
                    You issue partial or full refunds and need unbroken sequential Credit Notes (
                    <code>CN-1001</code>) linked to original invoices.
                  </li>
                  <li>
                    You sell across currencies or into Europe and need GBP VAT equivalents, GB→EU
                    export notices, or EU/NI (<code>XI</code>) Reverse Charge wording.
                  </li>
                  <li>
                    You want branded, zero-code PDFs and custom <code>INV-</code> prefixes at a
                    flat ${PRICING.monthlyUsd}/mo (${PRICING.annualUsd}/yr) with unlimited orders.
                  </li>
                </ul>
              </div>
            </div>

            <div className="hm-alert hm-alert-emerald">
              <strong>Honest v1.0 scope:</strong> {APP_NAME} focuses strictly on compliant PDF
              documents, Credit Notes, Packing Slips, Bulk ZIP archives, and VAT Summary CSVs. In
              v1.0 there are no direct SMTP PDF email attachments (customers use a signed App
              Proxy link inside your Shopify order email), no Peppol/ZUGFeRD XML e-invoicing
              network submissions, and no live Xero or FreeAgent API sync.
            </div>

            <h2>Related tools &amp; guides</h2>
            <ul>
              <li>
                Test your exact UK/EU invoice wording in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
                .
              </li>
              <li>
                Compare flat-rate vs volume-tiered app costs in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
                .
              </li>
              <li>
                Share sample PDFs and the CSV schema with your bookkeeper on{" "}
                <Link href="/for-accountants" className="hm-link">
                  {APP_NAME} for Accountants
                </Link>
                .
              </li>
              <li>
                Review full features and sample downloads on the{" "}
                <Link href="/flatrate-vat-invoices" className="hm-link">
                  {APP_NAME} overview
                </Link>
                .
              </li>
            </ul>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              Native vs App FAQ
            </h2>
            <div className="hm-faq-list">
              {NATIVE_FAQS.map((item) => (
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
              heading="Move beyond rigid native PDFs without volume fees"
              body={`Get Bulk ZIP exports, sequential Credit Notes, custom INV- prefixes, and GBP VAT equivalents for flat $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr — unlimited orders.`}
              secondaryLabel="Open Bulk Export Guide"
              secondaryHref="/guides/shopify-bulk-download-vat-invoices"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
