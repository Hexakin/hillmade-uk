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
  title: "Shopify UK & EU VAT Invoice Requirements (HMRC & Reverse Charge Guide)",
  description:
    "Plain-English guide to HMRC mandatory UK VAT invoice fields, 0%/5%/20% multi-rate summaries, post-Brexit GB-to-EU exports, intra-EU/NI (XI) B2B Reverse Charge, GBP equivalents, and credit notes.",
  path: "/guides/shopify-uk-eu-vat-invoice-requirements",
  type: "article",
  publishedTime: "2026-12-23T00:00:00Z",
  modifiedTime: "2026-12-23T00:00:00Z",
});

const VAT_FAQS = [
  {
    question: "What is the difference between a UK VAT invoice and a non-VAT invoice?",
    answer:
      "Only VAT-registered businesses can issue a VAT INVOICE and charge UK VAT. If your business is below the UK VAT registration threshold and not registered, your documents must be titled INVOICE and must not show a VAT registration number, VAT rate column, or VAT amount.",
  },
  {
    question: "What changed for GB-to-EU sales after Brexit?",
    answer:
      "Great Britain (GB) sits outside the EU VAT area, so goods exported from GB to an EU customer are treated as zero-rated exports (0% VAT) when export conditions are met, rather than EU intra-Community supplies. Northern Ireland (XI) remains aligned with EU goods VAT rules, so NI-to-EU B2B goods supplies with a valid EU VAT ID can use the Reverse Charge notice.",
  },
  {
    question: "When must a UK Shopify invoice show a GBP VAT equivalent?",
    answer:
      "Under HMRC rules, if a UK VAT-registered seller issues a VAT invoice in a foreign currency (such as EUR or USD), the total VAT payable must also be shown in pounds sterling (GBP) using an HMRC-approved exchange rate method for your tax point.",
  },
  {
    question: "Do refunds require a sequential Credit Note?",
    answer:
      "Yes. Rather than deleting or editing an issued VAT invoice, VAT-registered businesses normally issue a sequential Credit Note referencing the original invoice number, date, reason for adjustment, and the reversed net/VAT amounts.",
  },
  {
    question: "Does this guide count as formal tax advice?",
    answer:
      "No. This guide summarises common UK HMRC and EU VAT invoice formatting requirements for Shopify merchants. Always confirm complex cross-border supplies, IOSS, OSS, or local country rules with a qualified accountant or relevant tax authority.",
  },
] as const;

const HMRC_FIELDS = [
  { field: "Unique sequential number", detail: "Unique, unbroken series (e.g. INV-1001, INV-1002)." },
  { field: "Seller details & VAT number", detail: "Legal business name, address, and GB/XI or EU VAT number." },
  { field: "Invoice date & tax point", detail: "Date issued and time of supply if different." },
  { field: "Customer name & address", detail: "Buyer billing name and postal address." },
  { field: "Line-item description", detail: "Clear description, quantity, unit price excluding VAT, and rate per item." },
  { field: "Multi-rate VAT summary", detail: "Net total, VAT rate (0%, 5%, 20%), and VAT payable grouped by rate." },
  { field: "Discounts, shipping & totals", detail: "Any line/order discounts, net subtotal, total VAT, and gross total payable." },
  { field: "Foreign-currency GBP VAT", detail: "Required by HMRC when a UK VAT-registered seller invoices in a currency other than GBP." },
] as const;

export default function UkEuVatInvoiceRequirementsPage() {
  const jsonLd = buildJsonLdGraph(
    {
      "@type": "Article",
      headline: "Shopify UK & EU VAT Invoice Requirements (HMRC & Reverse Charge Guide)",
      description:
        "Complete reference for UK HMRC VAT invoice fields, 0%/5%/20% multi-rate summaries, GB-to-EU exports, intra-EU/NI (XI) B2B Reverse Charge notices, GBP VAT equivalents, and sequential credit notes.",
      author: {
        "@type": "Person",
        name: FOUNDER_NAME,
        url: shopifyUrl("/about"),
      },
      publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
      mainEntityOfPage: shopifyUrl("/guides/shopify-uk-eu-vat-invoice-requirements"),
    },
    faqSchema(VAT_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "UK & EU VAT Guide", path: "/guides/shopify-uk-eu-vat-invoice-requirements" },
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
                { label: "UK & EU VAT Requirements" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              Updated for 2026 · {STUDIO_NAME}
            </div>
            <h1 className="hm-h1-page">
              UK HMRC &amp; EU B2B Reverse Charge VAT invoice requirements for Shopify
            </h1>
            <p className="hm-lead">
              A clear, plain-English checklist of what belongs on a compliant Shopify PDF invoice
              — covering UK multi-rate VAT, post-Brexit GB exports, Northern Ireland (
              <code>XI</code>), intra-EU Reverse Charge, GBP equivalents, and credit notes.
            </p>
            <div className="hm-btn-row">
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-primary">
                Test Your Order in the Free VAT Checker
              </Link>
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary">
                See How {APP_NAME} Automates This
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Educational summary, not formal tax advice:</strong> Tax rules vary by
              product type, dispatch origin, and registration threshold (OSS/IOSS/local VAT).
              Confirm edge cases with your accountant or HMRC / relevant EU tax authority.
            </div>

            <h2>1. HMRC mandatory fields for a full UK VAT invoice</h2>
            <p>
              Standard Shopify order confirmations are <em>not</em> full VAT invoices. For UK
              HMRC compliance, a full VAT invoice typically needs the fields below:
            </p>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Required field</th>
                    <th>What to display</th>
                  </tr>
                </thead>
                <tbody>
                  {HMRC_FIELDS.map((row) => (
                    <tr key={row.field}>
                      <td>
                        <strong>{row.field}</strong>
                      </td>
                      <td>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>2. Multi-rate UK VAT summary (0%, 5%, and 20%)</h2>
            <p>
              If a single Shopify order mixes standard-rated items (20%), reduced-rate items
              (5%), and zero-rated items (0% — for example books or children&apos;s clothing),
              your invoice must group net amounts and VAT amounts <strong>separately by rate</strong>.
              Showing a single blended VAT total makes VAT returns error-prone for bookkeepers
              and fails HMRC&apos;s full VAT invoice requirements.
            </p>
            <p>
              <Link href="/flatrate-vat-invoices">FlatRate VAT Invoices</Link> calculates and
              prints a clean per-rate tax breakdown table automatically, reconciling shipping,
              duties, and discounts accurately.
            </p>

            <h2>3. Post-Brexit GB → EU export vs intra-EU / NI (XI) Reverse Charge</h2>
            <p>
              Mixing up <strong>zero-rated exports</strong> and{" "}
              <strong>intra-EU B2B Reverse Charge</strong> is one of the most common mistakes on
              Shopify invoice templates:
            </p>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>VAT treatment</th>
                    <th>Recommended notice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>GB seller → EU buyer</strong> (goods exported from Great Britain)
                    </td>
                    <td>Zero-rated export (0% VAT)</td>
                    <td>
                      <em>Zero-rated export — outside the scope of UK VAT (0% VAT)</em> (retain
                      proof of export).
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>EU seller → EU B2B buyer</strong> (valid EU VAT ID)
                    </td>
                    <td>Intra-EU Reverse Charge</td>
                    <td>
                      <em>VAT Reverse Charge — customer to account for VAT</em> (display buyer
                      VAT ID).
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Northern Ireland (XI) → EU B2B</strong> (goods, valid EU VAT ID)
                    </td>
                    <td>Intra-Community Reverse Charge</td>
                    <td>
                      <em>Reverse Charge — VAT to be accounted for by the recipient</em> (use{" "}
                      <code>XI</code> VAT prefix).
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>UK/EU VAT-registered → Rest of World</strong>
                    </td>
                    <td>Zero-rated export (0% VAT)</td>
                    <td>
                      <em>Zero-rated export (0% VAT)</em> with proof of shipment retained.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Non-VAT-registered seller</strong>
                    </td>
                    <td>No VAT charged</td>
                    <td>
                      Title document <code>INVOICE</code> and omit VAT number, rates, and VAT
                      totals.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>4. Foreign-currency invoices: HMRC GBP VAT equivalent</h2>
            <p>
              If you sell from the UK in EUR, USD, or another non-GBP currency via Shopify
              Markets, HMRC requires the <strong>total VAT payable to be displayed in GBP</strong>{" "}
              on the VAT invoice. Using a consistent exchange rate method (such as HMRC&apos;s
              monthly exchange rate table or the live rate captured at checkout) keeps your
              quarterly return aligned with your issued PDFs.
            </p>

            <h2>5. Sequential Credit Notes for partial and full refunds</h2>
            <p>
              Never overwrite or delete an issued VAT invoice after a customer returns an item or
              receives a partial refund. Issue a separate sequential{" "}
              <strong>Credit Note</strong> (for example <code>CN-1001</code>) that clearly shows:
            </p>
            <ul>
              <li>Its own unique sequential credit note number and issue date.</li>
              <li>A direct reference to the original invoice number (e.g. <code>INV-1042</code>).</li>
              <li>Negative or credited net subtotal, per-rate VAT adjustment, and gross total.</li>
              <li>The same seller and buyer details as the original invoice.</li>
            </ul>

            <h2>6. European character support (diacritics &amp; non-Latin scripts)</h2>
            <p>
              EU compliance breaks silently if your PDF font replaces Polish, Czech, Romanian,
              Turkish, Greek, Nordic, or Cyrillic characters with blank boxes or question marks.
              Using bundled Unicode TrueType fonts (such as Noto Sans TTF) guarantees buyer names
              and street addresses render exactly as entered at checkout across every EU market.
            </p>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              UK &amp; EU VAT FAQ
            </h2>
            <div className="hm-faq-list">
              {VAT_FAQS.map((item) => (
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
              heading="Generate HMRC & EU VAT invoices automatically"
              body={`All rules above built into ${APP_NAME} — flat $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr, unlimited orders, ${PRICING.trialDays}-day free trial.`}
              secondaryLabel="Open Free VAT Rule Checker"
              secondaryHref="/tools/vat-invoice-checker"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
