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
  title: "Sufio Alternative for Shopify — Credit Notes & Unlimited at $9/mo",
  description:
    "Honest 2026 comparison of Sufio vs FlatRate VAT Invoices. Compare Sufio's $7/$19/$49/$129/mo tiers and Peppol e-invoicing against FlatRate's flat $9/mo ($89/yr) unlimited UK & EU VAT PDFs.",
  path: "/compare/sufio-alternative",
});

const SUFIO_FAQS = [
  {
    question: "How much does Sufio cost compared to FlatRate VAT Invoices in 2026?",
    answer:
      "Sufio charges monthly by invoice volume and feature tier: Starter $7/mo (15 invoices), Growth $19/mo (50 invoices), Professional $49/mo (5,000 invoices, unlocking Credit Notes, multi-language, and EU VAT validation), Premium $129/mo (unlimited invoices, quotes, priority support), and Sufio Plus from $499/mo. Peppol/e-invoicing adds $0.05/doc. FlatRate VAT Invoices is a flat $9 USD/mo or $89 USD/yr with unlimited orders and Credit Notes included.",
  },
  {
    question: "Where is Sufio genuinely the better choice?",
    answer:
      "Sufio is the stronger choice if your business legally requires Peppol or government e-invoicing network submissions, direct SMTP email sending with PDF attachments and custom DMARC domains, quotes/pro forma invoices, built-in online invoice payment collection, or automated EU VAT ID validation.",
  },
  {
    question: "What happens if you exceed your invoice cap on Sufio?",
    answer:
      "Once a store hits its monthly invoice cap on Sufio, additional invoices are locked until you upgrade to the next plan or the monthly counter resets on the 1st of the next month. FlatRate VAT Invoices includes unlimited orders with zero caps.",
  },
  {
    question: "Does FlatRate VAT Invoices include Credit Notes and multi-language on the $9/mo plan?",
    answer:
      "Yes. Sequential Credit Notes (CN-1001) for partial and full refunds, all 6 EU languages (English, German, French, Spanish, Italian, Dutch) with bundled Noto Sans Unicode fonts, HMRC & EU VAT compliance notices, Bulk ZIP export, and Excel-safe VAT Summary CSV export are all included on the single flat plan.",
  },
  {
    question: "Can I get a Peppol / ZUGFeRD invoice from FlatRate VAT Invoices?",
    answer:
      "Not in v1.0. If Peppol, ZUGFeRD, or Factur-X government e-invoicing submission is a hard requirement today, Sufio (or another dedicated e-invoicing provider) is the better fit.",
  },
] as const;

export default function SufioAlternativePage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(SUFIO_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Sufio Alternative", path: "/compare/sufio-alternative" },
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
                { label: "Sufio Alternative" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              2026 pricing comparison · Verified December 2026
            </div>
            <h1 className="hm-h1-page">
              Sufio vs {APP_NAME}: honest comparison for UK &amp; EU Shopify stores
            </h1>
            <p className="hm-lead">
              Sufio is a feature-rich invoicing platform built for stores that need Peppol
              e-invoicing, quotes, and direct SMTP attachments. If you only need compliant UK
              HMRC &amp; EU VAT PDFs, sequential Credit Notes, and clean exports, you may not
              need to pay $49–$129/month.
            </p>
            <div className="hm-btn-row">
              <a
                href={SHOPIFY_APP_URL}
                className="hm-btn hm-btn-primary"
                {...(APP_STORE_IS_LIVE ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {APP_STORE_IS_LIVE ? `Try ${APP_NAME} Free for ${PRICING.trialDays} Days` : PRIMARY_CTA_LABEL}
              </a>
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary">
                View Product Overview
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Fair disclosure up front:</strong> If you legally need{" "}
              <strong>Peppol / government e-invoicing submissions</strong>,{" "}
              <strong>direct SMTP PDF email attachments with DMARC</strong>,{" "}
              <strong>quotes/pro forma</strong>, or{" "}
              <strong>online invoice payment collection</strong>, choose Sufio — FlatRate VAT
              Invoices v1.0 does not include those features.
            </div>

            <h2>Side-by-side pricing &amp; feature comparison</h2>
            <p className="hm-small">
              Sufio pricing verified from{" "}
              <a
                href="https://apps.shopify.com/sufio-for-shopify"
                target="_blank"
                rel="noopener noreferrer"
              >
                apps.shopify.com/sufio-for-shopify
              </a>{" "}
              and{" "}
              <a
                href="https://sufio.com/shopify/pricing/"
                target="_blank"
                rel="noopener noreferrer"
              >
                sufio.com/shopify/pricing
              </a>{" "}
              (monthly billing only; 14-day free trial). Pricing may change over time.
            </p>

            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Feature / Tier</th>
                    <th>Sufio: Automatic Invoices</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Entry price</strong>
                    </td>
                    <td>$7/mo (Starter — 15 invoices/mo cap)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>50 invoices / mo</strong>
                    </td>
                    <td>$19/mo (Growth — 50 invoices/mo cap)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Credit Notes + multi-language + B2B terms</strong>
                    </td>
                    <td>$49/mo ($588/yr) — Professional (5,000 cap)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included at $9 USD/mo ($89/yr)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Unlimited monthly invoices</strong>
                    </td>
                    <td>$129/mo ($1,548/yr) — Premium</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included at $9 USD/mo ($89/yr)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Multi-storefront enterprise tier</strong>
                    </td>
                    <td>Sufio Plus from $499/mo</td>
                    <td className="hm-table-highlight">Standard per-store flat rate</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Over-cap invoice handling</strong>
                    </td>
                    <td className="hm-table-no">
                      Locked until upgrade (resets 1st of month)
                    </td>
                    <td className="hm-table-yes hm-table-highlight">
                      Never capped — unlimited orders
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>UK HMRC &amp; EU VAT notices</strong>
                    </td>
                    <td className="hm-table-yes">Yes (plus EU VAT ID validation on Pro+)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Automatic multi-rate VAT, GB→EU export, EU/NI (<code>XI</code>) Reverse
                      Charge &amp; GBP equivalent
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Languages &amp; Unicode fonts</strong>
                    </td>
                    <td>Unlocked on Professional ($49/mo+)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      6 EU languages + Noto Sans Unicode TTF included
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sequential Credit Notes for refunds</strong>
                    </td>
                    <td>Unlocked on Professional ($49/mo+)</td>
                    <td className="hm-table-yes hm-table-highlight">Included</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk ZIP &amp; VAT Summary CSV</strong>
                    </td>
                    <td className="hm-table-yes">Bulk PDF export</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Bulk PDF ZIP + Excel-safe VAT Summary CSV
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PII stored at rest</strong>
                    </td>
                    <td>Stores invoices &amp; customer records</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero customer PII stored at rest (live in-memory)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Peppol / e-invoicing network</strong>
                    </td>
                    <td className="hm-table-yes">Yes (+$0.05/doc, capped per plan)</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Direct SMTP PDF attachments (DMARC)</strong>
                    </td>
                    <td className="hm-table-yes">Yes (Growth $19/mo+)</td>
                    <td className="hm-table-no hm-table-highlight">
                      Signed App Proxy email link in v1.0
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Quotes, pro forma &amp; online invoice pay</strong>
                    </td>
                    <td className="hm-table-yes">Yes (higher plans)</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>The real cost gap for Credit Notes &amp; EU B2B</h2>
            <div className="hm-grid-2">
              <article className="hm-card">
                <div className="hm-small hm-muted">Need Credit Notes &amp; EU languages</div>
                <h3 className="hm-h3">Sufio Professional: $588/yr</h3>
                <p className="hm-small">
                  $49/month (up to 5,000 invoices/month). Unlocks refund Credit Notes,
                  multi-language, EU B2B invoices, and EU VAT ID validation.
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  Save $499/yr (or $1,459/yr vs Unlimited)
                </div>
                <h3 className="hm-h3">{APP_NAME}: $89/yr</h3>
                <p className="hm-small">
                  $9/month or $89/year with unlimited orders, sequential Credit Notes, 6 EU
                  languages + Noto Sans Unicode fonts, Bulk ZIP, and VAT Summary CSV included.
                </p>
              </article>
            </div>

            <h2>Which app fits your store better?</h2>
            <div className="hm-split">
              <div className="hm-card">
                <h3 className="hm-h3">Choose Sufio if you need…</h3>
                <ul className="hm-list">
                  <li>Peppol or government continuous e-invoicing submissions.</li>
                  <li>Direct SMTP emails with attached PDF files and custom DMARC domain.</li>
                  <li>Quotes, pro forma invoices, or online invoice payment collection.</li>
                  <li>Automated real-time EU VIES VAT ID validation inside the app.</li>
                </ul>
              </div>
              <div className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <h3 className="hm-h3">Choose {APP_NAME} if you want…</h3>
                <ul className="hm-list">
                  <li>
                    Unlimited UK HMRC &amp; EU VAT PDF invoices and sequential Credit Notes at a
                    flat $9 USD/mo or $89 USD/yr.
                  </li>
                  <li>
                    6 EU languages, bundled Noto Sans Unicode fonts, HMRC/EU VAT rules, Bulk
                    ZIP, and VAT Summary CSV with zero feature gating.
                  </li>
                  <li>
                    Strict privacy minimization — zero customer names, emails, or addresses
                    stored at rest.
                  </li>
                </ul>
              </div>
            </div>

            <p>
              Also comparing Order Printer Pro? Read{" "}
              <Link href="/compare/order-printer-pro-alternative">
                Order Printer Pro vs {APP_NAME}
              </Link>
              , or check your store&apos;s exact VAT wording in our{" "}
              <Link href="/tools/vat-invoice-checker">free VAT Rule Checker</Link>.
            </p>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              Comparison FAQ
            </h2>
            <div className="hm-faq-list">
              {SUFIO_FAQS.map((item) => (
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
              heading="Compliant UK & EU VAT PDFs without $49–$129/mo plans"
              body="Try FlatRate VAT Invoices free for 14 days — $9 USD/mo or $89 USD/yr flat, unlimited orders, Credit Notes included."
              secondaryLabel="Try Free VAT Rule Checker"
              secondaryHref="/tools/vat-invoice-checker"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
