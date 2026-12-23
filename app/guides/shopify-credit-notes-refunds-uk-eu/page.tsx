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
  title: "Shopify Credit Notes for Refunds (HMRC Notice 700 & EU VAT Guide)",
  description:
    "How to issue compliant UK HMRC VAT Notice 700 and EU VAT Credit Notes for partial and full Shopify refunds — atomic sequential CN-1001 numbering, original invoice links, and avoiding spreadsheet drift.",
  path: "/guides/shopify-credit-notes-refunds-uk-eu",
  type: "article",
  publishedTime: "2026-12-23T00:00:00Z",
  modifiedTime: "2026-12-23T00:00:00Z",
});

const CREDIT_NOTE_FAQS = [
  {
    question: "Can I edit or delete the original Shopify VAT invoice after a refund?",
    answer:
      "No. Under HMRC VAT Notice 700 (Section 18) and EU VAT rules, once a VAT invoice has been issued, you must preserve it intact for your audit trail and issue a separate, sequentially numbered Credit Note that references the original invoice number and date.",
  },
  {
    question: "How quickly must a UK VAT Credit Note be issued after a Shopify refund?",
    answer:
      "Under HMRC Regulation 38 rules summarised in VAT Notice 700 (Section 18.2), a credit note must generally be issued within 14 days of the refund payment being made or the price reduction being agreed. Output tax is normally adjusted in the VAT period when the financial adjustment actually takes place.",
  },
  {
    question: "Do partial Shopify refunds require a Credit Note too?",
    answer:
      "Yes. Whether you refund one returned item out of three, refund shipping only, or agree a partial goodwill discount after invoicing, a VAT-registered business normally issues a Credit Note showing the reduced net value, applicable VAT rate(s), and credited VAT amount.",
  },
  {
    question: "Can I issue a Credit Note for an unpaid invoice or bad debt?",
    answer:
      "No. HMRC Notice 700 explicitly prohibits issuing a VAT credit note solely because a customer failed to pay. Bad debt relief follows a separate HMRC process rather than standard credit note adjustments.",
  },
  {
    question: "Does FlatRate VAT Invoices sync Credit Notes directly into Xero or FreeAgent?",
    answer:
      "Not via live API sync in v1.0. FlatRate VAT Invoices generates atomic sequential Credit Note PDFs (CN-1001) and includes refunded amounts in the Excel-safe 17-column VAT Summary CSV so your bookkeeper can reconcile cleanly. Direct SMTP PDF attachments and Peppol/ZUGFeRD XML e-invoicing are also outside v1.0 scope.",
  },
] as const;

const NOTICE_700_FIELDS = [
  {
    field: "Unique sequential Credit Note number",
    detail: "Its own unbroken series (e.g. CN-1001, CN-1002) separate from INV- numbers.",
  },
  {
    field: "Issue date",
    detail: "Normally issued within 14 days of paying the refund or agreeing the reduction.",
  },
  {
    field: "Reference to original invoice",
    detail: "Must cite the original VAT invoice number (e.g. INV-1042) and original invoice date.",
  },
  {
    field: "Supplier & customer details",
    detail: "Seller legal name, address, VAT number, plus buyer billing name and postal address.",
  },
  {
    field: "Reason & line-item breakdown",
    detail: "Description of returned/adjusted items, quantities, and reason for the credit.",
  },
  {
    field: "Net, VAT rate(s) & VAT credited",
    detail: "Exact net reduction grouped by VAT rate (0%, 5%, 20%), plus VAT credited (in GBP for UK VAT).",
  },
] as const;

export default function ShopifyCreditNotesRefundsGuidePage() {
  const jsonLd = buildJsonLdGraph(
    {
      "@type": "Article",
      headline: "Shopify Credit Notes for Refunds (HMRC Notice 700 & EU VAT Guide)",
      description:
        "Complete guide to issuing sequential UK HMRC VAT Notice 700 and EU VAT Credit Notes for partial and full Shopify refunds without spreadsheet drift.",
      author: {
        "@type": "Person",
        name: FOUNDER_NAME,
        url: shopifyUrl("/about"),
      },
      publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
      mainEntityOfPage: shopifyUrl("/guides/shopify-credit-notes-refunds-uk-eu"),
    },
    faqSchema(CREDIT_NOTE_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Credit Notes for Refunds Guide", path: "/guides/shopify-credit-notes-refunds-uk-eu" },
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
                { label: "Credit Notes for Refunds" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              HMRC VAT Notice 700 &amp; EU VAT · {STUDIO_NAME}
            </div>
            <h1 className="hm-h1-page">
              UK HMRC &amp; EU VAT Credit Notes for Shopify partial and full refunds
            </h1>
            <p className="hm-lead">
              Refunding an order inside Shopify does not automatically create a compliant VAT
              Credit Note. Here is what HMRC VAT Notice 700 (Section 18) and EU VAT rules expect
              — and how atomic <code>CN-1001</code> numbering keeps your bookkeeper out of
              spreadsheet chaos.
            </p>
            <div className="hm-btn-row">
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-primary">
                Check Refund Rules in Free VAT Tool
              </Link>
              <Link href="/for-accountants" className="hm-btn hm-btn-secondary">
                Download Sample Credit Note PDF
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Educational summary, not formal tax advice:</strong> VAT adjustment timing
              and local invoicing rules vary between the UK and EU member states. Confirm edge
              cases (such as cross-border OSS refunds or bad debt relief) with a qualified
              accountant.
            </div>

            <h2>1. What HMRC VAT Notice 700 (Section 18.2) requires</h2>
            <p>
              For a credit note to validly adjust output tax on a UK VAT return (and mirror EU
              VAT correction requirements), it must reflect a genuine commercial event — such as
              returned goods, damaged stock, a billing mistake, or an agreed post-invoice price
              reduction — and contain these mandatory fields:
            </p>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Required Credit Note field</th>
                    <th>What to display</th>
                  </tr>
                </thead>
                <tbody>
                  {NOTICE_700_FIELDS.map((row) => (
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

            <h2>2. Partial vs full Shopify refunds</h2>
            <p>
              Full order cancellations are usually easy to spot at quarter-end.{" "}
              <strong>Partial refunds</strong> are where Shopify VAT bookkeeping quietly drifts:
            </p>
            <ul>
              <li>
                <strong>Single-item return on a multi-rate order:</strong> If an order held both
                a 20% standard-rated item and a 0% zero-rated item (for example a book), returning
                one item must credit the exact VAT rate of <em>that</em> line item — not a
                blended percentage.
              </li>
              <li>
                <strong>Multiple partial refunds on one order:</strong> If a buyer returns one
                item in week 1 and receives a goodwill shipping refund in week 3, each Shopify
                refund event needs its own unique sequential Credit Note number (e.g.{" "}
                <code>CN-1004</code> and <code>CN-1009</code>) keyed to{" "}
                <code>(orderId, refundId)</code> — both pointing back to the original{" "}
                <code>INV-</code> invoice.
              </li>
              <li>
                <strong>Foreign-currency refunds (UK sellers):</strong> When reversing VAT on a
                EUR or USD order, show the credited VAT in pounds sterling (GBP) alongside the
                transaction currency so your VAT return reconciles properly.
              </li>
            </ul>

            <h2>3. Common spreadsheet drift pitfalls to avoid</h2>
            <div className="hm-grid-2">
              <article className="hm-card">
                <h3 className="hm-h3">Overwriting the original PDF</h3>
                <p className="hm-small">
                  Regenerating an invoice with reduced line items erases the original tax record.
                  Always preserve the issued <code>INV-</code> PDF and add a separate{" "}
                  <code>CN-</code> document.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">Manual counter gaps &amp; duplicates</h3>
                <p className="hm-small">
                  Two staff members exporting refund spreadsheets at the same time often hand out
                  the same <code>CN-</code> number twice or skip numbers when deleting drafts.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">Missing original invoice link</h3>
                <p className="hm-small">
                  A Credit Note showing only the Shopify order name (<code>#1084</code>) without
                  the issued VAT invoice number (<code>INV-1042</code>) fails HMRC cross-reference
                  checks.
                </p>
              </article>
              <article className="hm-card">
                <h3 className="hm-h3">Mixing refund timing &amp; VAT periods</h3>
                <p className="hm-small">
                  Under Regulation 38, the VAT adjustment follows when the financial refund takes
                  place — track the refund date distinctly from the original order tax point.
                </p>
              </article>
            </div>

            <h2>4. How atomic sequential numbering prevents errors</h2>
            <p>
              <Link href="/flatrate-vat-invoices" className="hm-link">
                {APP_NAME}
              </Link>{" "}
              stores an atomic database counter keyed to <code>(shop, orderId, refundId)</code>{" "}
              (with zero customer names, emails, or addresses saved at rest). Re-downloading the
              same refund always returns the exact same <code>CN-1001</code> number — never a
              duplicate, never a gap — and prints a direct reference to the original invoice.
            </p>
            <p>
              On the{" "}
              <Link href="/for-accountants" className="hm-link">
                For Accountants page
              </Link>
              , you can download a real rendered sample Credit Note PDF (
              <code>credit-note-uk-refund.pdf</code>) plus our 17-column{" "}
              <code>sample-vat-summary.csv</code>.
            </p>

            <div className="hm-alert hm-alert-amber">
              <strong>Honest v1.0 scope:</strong> {APP_NAME} does not currently send direct SMTP
              email attachments, submit Peppol/ZUGFeRD XML e-invoices, or run live Xero/FreeAgent
              API sync. Credit Note PDFs are generated on demand, included in Bulk ZIP exports,
              and reconciled via Excel-safe VAT Summary CSV — all on one flat $
              {PRICING.monthlyUsd} USD/mo (${PRICING.annualUsd} USD/yr) plan.
            </div>

            <h2>Related tools &amp; comparisons</h2>
            <ul>
              <li>
                Preview refund wording in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
                .
              </li>
              <li>
                See which invoicing apps charge $49/mo+ just to unlock Credit Notes in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
                .
              </li>
              <li>
                Learn why built-in invoices lack sequential Credit Notes in{" "}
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
              Credit Note FAQ
            </h2>
            <div className="hm-faq-list">
              {CREDIT_NOTE_FAQS.map((item) => (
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
              heading="Atomic sequential Credit Notes included at $9/mo"
              body={`No $49/mo upgrade required. ${APP_NAME} includes partial/full refund Credit Notes, multi-rate VAT summaries, Bulk ZIP, and CSV exports for $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr flat.`}
              secondaryLabel="Download Accountant Samples"
              secondaryHref="/for-accountants"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
