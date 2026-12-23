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
  title: "Shopify EU B2B Reverse Charge & Northern Ireland (XI) VAT Invoices",
  description:
    "Plain-English guide to EU B2B Reverse Charge, Northern Ireland XI VAT invoices, GB→EU zero-rated exports, and the crucial difference in native Shopify Tax VIES validation for EU-fulfilled vs UK-fulfilled stores.",
  path: "/guides/shopify-b2b-eu-reverse-charge-invoices",
  type: "article",
  publishedTime: "2026-12-23T00:00:00Z",
  modifiedTime: "2026-12-23T00:00:00Z",
});

const REVERSE_CHARGE_FAQS = [
  {
    question: "Does native Shopify Tax VIES VAT ID validation work for UK-fulfilled stores?",
    answer:
      "No. On standard Shopify plans, native Shopify Tax VIES checkout validation works only for EU-fulfilled stores selling cross-border within the EU — NOT for UK-fulfilled stores. Great Britain sits outside the EU VAT area, so goods dispatched from GB to the EU follow UK zero-rated export rules rather than intra-EU B2B Reverse Charge.",
  },
  {
    question: "What is the difference between a GB→EU export and an intra-EU B2B Reverse Charge?",
    answer:
      "Goods shipped from Great Britain (GB) to an EU buyer are zero-rated exports from the UK (0% VAT with proof of export retained), regardless of whether the buyer holds an EU VAT ID. An intra-EU B2B Reverse Charge applies when goods move between two different EU member states (or from Northern Ireland using an XI VAT prefix into the EU) and the buyer provides a valid EU VAT ID.",
  },
  {
    question: "Which VAT prefix should Northern Ireland businesses use for EU B2B goods invoices?",
    answer:
      "Under the Windsor Framework, Northern Ireland remains aligned with EU VAT rules for the movement of goods. Businesses trading goods between Northern Ireland and EU member states use their XI-prefixed VAT number (not GB) on intra-Community B2B Reverse Charge invoices.",
  },
  {
    question: "What statutory wording should appear on an EU B2B Reverse Charge invoice?",
    answer:
      "Display both the supplier's EU/XI VAT number and the buyer's verified EU VAT ID, charge 0% VAT, and include an explicit statutory notice such as 'Reverse Charge — VAT to be accounted for by the recipient' (citing Article 196 / Article 138 of the EU VAT Directive where appropriate, confirmed with your accountant).",
  },
  {
    question: "Does FlatRate VAT Invoices support Peppol/ZUGFeRD e-invoicing or live VIES checkout widgets?",
    answer:
      "Not in v1.0. FlatRate VAT Invoices formats compliant PDF VAT invoices, automatically applying GB→EU zero-rated export or intra-EU/NI (XI) Reverse Charge notices when buyer VAT IDs are captured on the order. It does not transmit Peppol/ZUGFeRD XML e-invoices, send direct SMTP PDF attachments, or run live Xero/FreeAgent API sync.",
  },
] as const;

export default function ShopifyB2bEuReverseChargeGuidePage() {
  const jsonLd = buildJsonLdGraph(
    {
      "@type": "Article",
      headline: "Shopify EU B2B Reverse Charge & Northern Ireland (XI) VAT Invoices",
      description:
        "How to format compliant intra-EU B2B Reverse Charge, Northern Ireland XI, and post-Brexit GB→EU zero-rated export PDF invoices on Shopify — including native Shopify Tax VIES limits.",
      author: {
        "@type": "Person",
        name: FOUNDER_NAME,
        url: shopifyUrl("/about"),
      },
      publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
      datePublished: "2026-12-23",
      dateModified: "2026-12-23",
      mainEntityOfPage: shopifyUrl("/guides/shopify-b2b-eu-reverse-charge-invoices"),
    },
    faqSchema(REVERSE_CHARGE_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      {
        name: "EU B2B Reverse Charge & NI XI Guide",
        path: "/guides/shopify-b2b-eu-reverse-charge-invoices",
      },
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
                { label: "EU B2B Reverse Charge & NI (XI)" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              Cross-border B2B VAT · {STUDIO_NAME}
            </div>
            <h1 className="hm-h1-page">
              Shopify EU B2B Reverse Charge &amp; Northern Ireland (<code>XI</code>) VAT invoices
            </h1>
            <p className="hm-lead">
              Cross-border B2B VAT wording is one of the easiest things to get wrong on Shopify
              — especially after Brexit. This guide clarifies the exact split between{" "}
              <strong>GB→EU zero-rated exports</strong>,{" "}
              <strong>intra-EU / Northern Ireland (<code>XI</code>) Reverse Charge</strong>, and
              where Shopify&apos;s native VIES validation actually works.
            </p>
            <div className="hm-btn-row">
              <Link href="/tools/vat-invoice-checker" className="hm-btn hm-btn-primary">
                Test Your Route in Free VAT Checker
              </Link>
              <Link href="/for-accountants" className="hm-btn hm-btn-secondary">
                See Sample EU Invoice PDF
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-amber">
              <strong>Critical Shopify Tax fact:</strong> On standard Shopify plans, native{" "}
              <strong>Shopify Tax VIES checkout validation works ONLY for EU-fulfilled stores, NOT
              UK-fulfilled stores.</strong> If your warehouse ships from Great Britain (GB), you
              must treat EU sales as UK zero-rated exports (retaining proof of export), not
              intra-EU VIES Reverse Charge supplies. Always confirm edge cases with your
              accountant.
            </div>

            <h2>1. GB→EU zero-rated export vs intra-EU / NI (XI) Reverse Charge</h2>
            <p>
              The invoice wording depends on <strong>where the goods physically ship from</strong>{" "}
              — not just your company&apos;s registered office:
            </p>
            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Dispatch route</th>
                    <th>VAT treatment</th>
                    <th>Required seller / buyer VAT IDs &amp; statutory notice</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>GB warehouse → EU B2B or B2C</strong>
                    </td>
                    <td>Zero-rated export (0% UK VAT)</td>
                    <td>
                      Seller <code>GB</code> VAT number. Notice:{" "}
                      <em>Zero-rated export — outside the scope of UK VAT (0% VAT)</em>. Keep
                      official proof of export.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>EU warehouse → different EU country (B2B)</strong>
                    </td>
                    <td>Intra-EU Reverse Charge (0% VAT)</td>
                    <td>
                      Seller EU VAT ID + valid buyer EU VAT ID. Notice:{" "}
                      <em>VAT Reverse Charge — customer to account for VAT</em>.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Northern Ireland (<code>XI</code>) → EU B2B (goods)</strong>
                    </td>
                    <td>Intra-Community Reverse Charge (0% VAT)</td>
                    <td>
                      Seller <code>XI</code> VAT ID (not <code>GB</code>) + valid buyer EU VAT
                      ID. Notice:{" "}
                      <em>Reverse Charge — VAT to be accounted for by the recipient</em>.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>EU warehouse → same EU country (B2B)</strong>
                    </td>
                    <td>Domestic VAT</td>
                    <td>
                      Standard local VAT rate applies unless a specific domestic reverse-charge
                      product rule covers the goods.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>2. What native Shopify Tax VIES validation covers (and misses)</h2>
            <ul>
              <li>
                <strong>Where it works:</strong> Standard-plan stores with an active{" "}
                <strong>EU fulfillment location</strong> shipping to a business customer in a{" "}
                <em>different</em> EU member state. When VIES verifies the buyer&apos;s VAT ID in
                real time, Shopify Tax strips VAT at checkout.
              </li>
              <li>
                <strong>Where it does NOT work:</strong> UK-fulfilled stores on standard plans do
                not get native Shopify Tax VIES Reverse Charge checkout validation.
              </li>
              <li>
                <strong>When VIES is down or invalid:</strong> Shopify falls back to charging
                standard VAT rather than granting an unverified exemption.
              </li>
              <li>
                <strong>Why your invoice PDF still matters:</strong> Even when checkout calculates
                0% correctly, the PDF invoice sent to the buyer&apos;s accounts department must
                display both VAT numbers, the statutory Reverse Charge notice, and diacritics
                intact (Polish, Czech, Romanian, Greek, Nordic, Turkish, Cyrillic).
              </li>
            </ul>

            <h2>3. Clean Unicode rendering &amp; multi-language PDFs</h2>
            <p>
              European B2B invoices regularly reject or stall in accounts payable when PDF fonts
              garble characters like <code>Łódź</code>, <code>Müller</code>, or{" "}
              <code>Αθήνα</code>.{" "}
              <Link href="/flatrate-vat-invoices" className="hm-link">
                {APP_NAME}
              </Link>{" "}
              bundles <strong>Noto Sans Unicode TTF fonts</strong> across 6 EU languages (
              <code>en</code>, <code>de</code>, <code>fr</code>, <code>es</code>, <code>it</code>,{" "}
              <code>nl</code>) plus custom JSON label overrides — so every buyer name and legal
              notice renders crisply at a flat ${PRICING.monthlyUsd} USD/mo ($
              {PRICING.annualUsd} USD/yr).
            </p>
            <p>
              See a live rendered example (German labels + Polish diacritics) on{" "}
              <Link href="/for-accountants" className="hm-link">
                For Accountants
              </Link>
              .
            </p>

            <h2>4. Capturing buyer EU VAT IDs reliably</h2>
            <p>
              Make sure your checkout or cart note captures the buyer&apos;s VAT ID clearly (for
              example in order notes or attributes such as <code>VAT ID: DE294810372</code>) so
              {APP_NAME} prints it automatically on the invoice PDF and records it in column 8 (
              <code>Buyer VAT ID</code>) of your Excel-safe VAT Summary CSV.
            </p>

            <div className="hm-alert hm-alert-emerald">
              <strong>Honest v1.0 scope:</strong> {APP_NAME} does not submit Peppol, ZUGFeRD, or
              Factur-X XML e-invoices to government networks in v1.0, does not send direct SMTP
              PDF email attachments (uses a signed App Proxy download link in Shopify&apos;s order
              email), and does not offer live Xero/FreeAgent API sync (uses VAT Summary CSV). If
              Peppol submission is legally mandatory for your B2B buyers today, review our fair{" "}
              <Link href="/compare/sufio-alternative" className="hm-link">
                Sufio comparison
              </Link>
              .
            </div>

            <h2>Related tools &amp; guides</h2>
            <ul>
              <li>
                Check any seller/buyer country pairing in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
                .
              </li>
              <li>
                Compare flat-rate vs $49/mo+ EU invoicing tiers in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
                .
              </li>
              <li>
                Read the full UK &amp; EU checklist in{" "}
                <Link href="/guides/shopify-uk-eu-vat-invoice-requirements" className="hm-link">
                  Shopify UK &amp; EU VAT Invoice Requirements
                </Link>
                .
              </li>
            </ul>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              EU B2B Reverse Charge &amp; NI (XI) FAQ
            </h2>
            <div className="hm-faq-list">
              {REVERSE_CHARGE_FAQS.map((item) => (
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
              heading="Accurate GB export & EU Reverse Charge PDFs at $9/mo"
              body={`6 EU languages, bundled Noto Sans Unicode fonts, and automatic UK/EU/NI (XI) statutory notices — flat $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr, unlimited orders.`}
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
