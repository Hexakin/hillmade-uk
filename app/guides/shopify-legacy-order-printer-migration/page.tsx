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
  SUNSET_DATE,
  breadcrumbSchema,
  buildJsonLdGraph,
  faqSchema,
  shopifyPageMetadata,
  shopifyUrl,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: `Shopify Legacy Order Printer Sunset (${SUNSET_DATE}) Migration Guide`,
  description:
    "Plain-English migration guide for Shopify's Legacy Order Printer sunset on January 6, 2027. Replace custom Liquid templates in 3 zero-code steps with compliant UK/EU VAT invoices.",
  path: "/guides/shopify-legacy-order-printer-migration",
  type: "article",
  publishedTime: "2026-12-23T00:00:00Z",
  modifiedTime: "2026-12-23T00:00:00Z",
});

const MIGRATION_STEPS = [
  {
    name: "Record your current invoice number and seller details",
    text: "Before switching off Legacy Order Printer, note your most recent sequential invoice number, your legal company name, registered address, VAT/EORI numbers, and preferred invoice prefix or language settings.",
  },
  {
    name: "Configure your layout in the zero-code Designer",
    text: "Install FlatRate VAT Invoices and open the Designer inside Shopify Admin. Pick Modern, Classic HMRC, or Bold, upload your logo, select your seller country (GB, XI, EU, or non-VAT mode), choose your language and paper size (A4 or US Letter), and set your starting invoice number to continue your sequence without gaps.",
  },
  {
    name: "Verify sample PDFs and update your order confirmation email link",
    text: "Preview sample invoices, credit notes, and packing slips right inside the Designer. Save your settings, then paste the ready-made HMAC-signed download button snippet from Email Link Setup into Shopify Admin → Settings → Notifications → Order confirmation so customers can download their own PDFs.",
  },
] as const;

const MIGRATION_FAQS = [
  {
    question: "When does Shopify's Legacy Order Printer stop working?",
    answer:
      "Shopify's Legacy Order Printer retires on January 6, 2027 (auto-removed, with final support cutoff on January 15, 2027). Merchants still relying on the legacy app should move their invoice and packing slip workflows before that date so dispatch and VAT compliance are not interrupted.",
  },
  {
    question: "Do I have to rewrite or migrate my old Liquid invoice templates?",
    answer:
      "No. Most merchants only used Liquid to add a logo, VAT number, multi-rate tax summary, or Reverse Charge notice. FlatRate VAT Invoices provides three built-in zero-code templates (Modern, Classic HMRC, and Bold) with those fields configured via simple form inputs and live PDF preview.",
  },
  {
    question: "Will switching apps reset my sequential invoice numbers?",
    answer:
      "No — as long as you enter your next sequential invoice number in the Designer before generating your first invoice. You can also configure a custom prefix and token template such as {{PREFIX}}{{YYYY}}-{{MM}}-{{0001}} to match your accountant's existing sequence.",
  },
  {
    question: "What if I am not VAT-registered yet?",
    answer:
      "Toggle off the VAT-registered setting in the Designer. Documents automatically switch from VAT INVOICE to INVOICE and hide VAT columns, tax breakdowns, and reverse-charge notices.",
  },
  {
    question: "What if my business actually needs Shopify's free new Order Printer app?",
    answer:
      "If you only print simple unnumbered receipts and are comfortable maintaining Liquid templates yourself, Shopify's newer free Order Printer app may cover basic needs. If you need automatic sequential numbering, HMRC/EU multi-rate VAT logic, credit notes for refunds, bulk ZIP downloads, and VAT Summary CSVs without touching code, a dedicated VAT app saves ongoing maintenance.",
  },
] as const;

export default function LegacyOrderPrinterMigrationPage() {
  const jsonLd = buildJsonLdGraph(
    {
      "@type": "HowTo",
      name: `How to Migrate Off Shopify Legacy Order Printer Before ${SUNSET_DATE}`,
      description:
        "Three-step zero-code migration checklist to replace Shopify's Legacy Order Printer with compliant UK HMRC and EU VAT PDF invoices, credit notes, and packing slips.",
      totalTime: "PT10M",
      url: shopifyUrl("/guides/shopify-legacy-order-printer-migration"),
      step: MIGRATION_STEPS.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: step.name,
        text: step.text,
      })),
    },
    faqSchema(MIGRATION_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Migration Guide", path: "/guides/shopify-legacy-order-printer-migration" },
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
                { label: "Legacy Order Printer Migration" },
              ]}
            />
            <div className="hm-badge hm-badge-amber" style={{ marginBottom: 14 }}>
              Sunset deadline: {SUNSET_DATE}
            </div>
            <h1 className="hm-h1-page">
              Migrating off Shopify&apos;s Legacy Order Printer — without rewriting Liquid
            </h1>
            <p className="hm-lead">
              A practical, zero-code migration checklist for UK and EU Shopify merchants moving
              to compliant PDF VAT invoices, sequential credit notes, and packing slips before{" "}
              {SUNSET_DATE}.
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
              <strong>Why act before {SUNSET_DATE}?</strong> Shopify is retiring and
              auto-removing Legacy Order Printer on {SUNSET_DATE} (final support cutoff January
              15, 2027). Its native replacement under{" "}
              <em>Settings &gt; Shipping and delivery &gt; Documents</em> copies templates used in
              the prior 90 days, but does not auto-select them, blocks custom scripts, still
              requires Liquid edits, and lacks customer self-serve PDF links, sequential Credit
              Notes, Bulk ZIP downloads, and VAT Summary CSVs.
            </div>

            <h2>Why you don&apos;t need to rewrite Liquid templates</h2>
            <p>
              For years, merchants kept Shopify&apos;s Legacy Order Printer alive by pasting
              fragile HTML and Liquid snippets from forum posts to add a logo, VAT registration
              number, shipping tax rate, or post-Brexit export notice. Every Shopify checkout
              change or multi-currency order risked breaking the layout silently.
            </p>
            <p>
              Instead of spending hours debugging Liquid syntax for another DIY template, a
              dedicated zero-code invoice generator separates <strong>data &amp; tax logic</strong>{" "}
              from <strong>visual layout</strong>:
            </p>
            <ul>
              <li>
                <strong>No HTML or CSS editing:</strong> switch between Modern, Classic HMRC, and
                Bold layouts with a click, upload a PNG/JPG logo, and pick your brand colour with
                automatic WCAG contrast protection.
              </li>
              <li>
                <strong>Automatic UK &amp; EU VAT compliance rules:</strong> multi-rate tax
                summaries (0%, 5%, 20%), GB-to-EU zero-rated exports, intra-EU/NI (<code>XI</code>)
                B2B Reverse Charge notices, and foreign-currency GBP VAT equivalent callouts.
              </li>
              <li>
                <strong>Built-in audit trail for refunds:</strong> sequential credit notes (
                <code>CN-1001</code>) referencing the original invoice number, which Liquid print
                templates cannot track safely across multiple orders.
              </li>
            </ul>

            <h2>3-step zero-code migration checklist</h2>
            <div className="hm-grid-1" style={{ display: "grid", gap: 16 }}>
              {MIGRATION_STEPS.map((step, idx) => (
                <article key={step.name} className="hm-card">
                  <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 10 }}>
                    Step {idx + 1}
                  </div>
                  <h3 className="hm-h3">{step.name}</h3>
                  <p className="hm-body">{step.text}</p>
                </article>
              ))}
            </div>

            <h2>Legacy Order Printer vs FlatRate VAT Invoices</h2>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Capability</th>
                    <th>Legacy Order Printer</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Status past {SUNSET_DATE}</td>
                    <td className="hm-table-no">Sunsetting</td>
                    <td className="hm-table-yes hm-table-highlight">Actively maintained</td>
                  </tr>
                  <tr>
                    <td>Template customization</td>
                    <td>Manual Liquid / HTML / CSS</td>
                    <td className="hm-table-highlight">Zero-code Designer + live PDF preview</td>
                  </tr>
                  <tr>
                    <td>Sequential invoice &amp; credit note numbering</td>
                    <td className="hm-table-no">No built-in atomic counter</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Atomic sequential INV &amp; CN numbering
                    </td>
                  </tr>
                  <tr>
                    <td>UK HMRC multi-rate &amp; EU Reverse Charge</td>
                    <td className="hm-table-no">Manual Liquid conditionals</td>
                    <td className="hm-table-yes hm-table-highlight">Automatic by country &amp; VAT ID</td>
                  </tr>
                  <tr>
                    <td>Customer PDF self-download link</td>
                    <td className="hm-table-no">Manual / workaround only</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Signed App Proxy link in order emails
                    </td>
                  </tr>
                  <tr>
                    <td>Bulk ZIP &amp; VAT Summary CSV</td>
                    <td className="hm-table-no">Browser print only</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Bulk PDF ZIP + Excel-safe VAT CSV
                    </td>
                  </tr>
                  <tr>
                    <td>Pricing</td>
                    <td>Free (until sunset)</td>
                    <td className="hm-table-highlight">
                      Flat ${PRICING.monthlyUsd}/mo or ${PRICING.annualUsd}/yr (unlimited orders)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Quick check before you flip the switch</h2>
            <ul className="hm-checklist">
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  Download a <strong>sample UK VAT</strong> invoice, a{" "}
                  <strong>cross-border EU/international</strong> invoice, and a{" "}
                  <strong>credit note</strong> to confirm figures match your accountant&apos;s
                  expectations.
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  If your B2B customers provide EU VAT IDs at checkout, verify your store captures
                  them in order notes or attributes (for example <code>VAT ID: DE294810372</code>).
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  Use the built-in <strong>Email Link Setup</strong> page to test a real order
                  confirmation button (remember: Shopify&apos;s generic &ldquo;Send test&rdquo;
                  email uses a placeholder order, so verify against an actual order link).
                </span>
              </li>
              <li>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>
                  Keep an archive of any historical Legacy Order Printer PDFs you already issued,
                  and set your starting number one step higher to prevent overlap.
                </span>
              </li>
            </ul>

            <p>
              Need to double-check legal wording for your store&apos;s VAT setup? Read our{" "}
              <Link href="/guides/shopify-uk-eu-vat-invoice-requirements">
                UK &amp; EU VAT Invoice Requirements guide
              </Link>{" "}
              or test any scenario in the{" "}
              <Link href="/tools/vat-invoice-checker">free VAT Rule Checker</Link>.
            </p>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              Migration FAQ
            </h2>
            <div className="hm-faq-list">
              {MIGRATION_FAQS.map((item) => (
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
              heading="Move off Legacy Order Printer in 10 minutes"
              body="No Liquid rewrites, no automatic order-tier upgrades. Test FlatRate VAT Invoices free for 14 days — $9 USD/mo or $89 USD/yr flat afterwards."
              secondaryLabel="View App Overview"
              secondaryHref="/flatrate-vat-invoices"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
