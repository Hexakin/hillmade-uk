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
  title: "Vify Order Printer Alternative for Shopify — Fair 2026 Comparison",
  description:
    "Side-by-side 2026 comparison of Vify Order Printer PDF Invoice (Free / $8.99–$10.99 / $29.99 / $69.99/mo) vs FlatRate VAT Invoices ($9/mo or $89/yr flat unlimited).",
  path: "/compare/vify-alternative",
});

const VIFY_FAQS = [
  {
    question: "How much does Vify Order Printer PDF Invoice cost in 2026?",
    answer:
      "Vify offers a Free plan covering the 50 latest orders, a Starter plan priced around $8.99–$10.99/mo (unlimited orders, branding removal, automated email delivery), a Premium plan at $29.99/mo (ex-tax price displays, pro forma invoices, custom sender email, HS codes), and an Ultimate plan at $69.99/mo (custom templates, API access, priority chat).",
  },
  {
    question: "How does FlatRate VAT Invoices compare on pricing?",
    answer:
      "FlatRate VAT Invoices charges a single flat rate of $9 USD/mo or $89 USD/yr (two months free) with unlimited orders and every feature included — no separate $29.99/mo or $69.99/mo upgrades to unlock UK/EU multi-rate tax formatting, custom prefixes, or exports.",
  },
  {
    question: "Where is Vify genuinely the better fit?",
    answer:
      "If you want built-in automated PDF email attachments on a budget Starter plan (without pasting a download link into Shopify's order confirmation template), or if you specifically need pro forma invoices, HS codes, or API access on Vify's higher tiers, Vify is a solid choice.",
  },
  {
    question: "Does FlatRate VAT Invoices send direct SMTP PDF attachments?",
    answer:
      "No. In v1.0, customers download PDFs through a signed HMAC-verified App Proxy link placed once in your Shopify order confirmation email. Direct SMTP email sending with file attachments, Peppol/ZUGFeRD XML e-invoicing, and live Xero/FreeAgent API sync are not included in v1.0.",
  },
  {
    question: "Does FlatRate VAT Invoices store customer email addresses or order addresses?",
    answer:
      "No. FlatRate VAT Invoices stores zero customer PII at rest. Buyer names and postal addresses are read live in memory from Shopify strictly to render each PDF and immediately discarded; customer email and phone fields are never queried.",
  },
] as const;

export default function VifyAlternativePage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(VIFY_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Vify Alternative", path: "/compare/vify-alternative" },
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
                { label: "Vify Alternative" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              2026 pricing comparison · Verified December 2026
            </div>
            <h1 className="hm-h1-page">
              Vify Order Printer PDF Invoice vs {APP_NAME}
            </h1>
            <p className="hm-lead">
              Vify is a popular general-purpose PDF invoice app with a free 50-order tier and
              direct email automation. Once you need ex-tax displays, UK HMRC multi-rate VAT
              breakdowns, or sequential refund Credit Notes, Vify pushes stores toward $29.99/mo
              or higher — while {APP_NAME} stays flat at ${PRICING.monthlyUsd} USD/mo ($
              {PRICING.annualUsd} USD/yr).
            </p>
            <div className="hm-btn-row">
              <a
                href={SHOPIFY_APP_URL}
                className="hm-btn hm-btn-primary"
                {...(APP_STORE_IS_LIVE ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {APP_STORE_IS_LIVE ? `Try ${APP_NAME} Free for ${PRICING.trialDays} Days` : PRIMARY_CTA_LABEL}
              </a>
              <Link
                href="/tools/shopify-invoice-app-cost-calculator"
                className="hm-btn hm-btn-secondary"
              >
                Run the Cost Calculator
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Fair disclosure up front:</strong> If built-in automated PDF email
              attachments, pro forma invoices, HS codes, or API access matter more than UK/EU
              VAT compliance workflows, Vify may suit you better. {APP_NAME} v1.0 uses a signed
              App Proxy download link inside Shopify&apos;s order confirmation email — not direct
              SMTP PDF attachments — and does not include Peppol/ZUGFeRD XML e-invoicing or live
              Xero/FreeAgent API sync.
            </div>

            <h2>Verified 2026 pricing &amp; feature comparison</h2>
            <p className="hm-small">
              Vify pricing verified from public Shopify App Store listings in December 2026.
              Competitor pricing and tier inclusions may change over time.
            </p>

            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Tier / Capability</th>
                    <th>Vify Order Printer PDF Invoice</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Free tier</strong>
                    </td>
                    <td className="hm-table-yes">$0 (50 latest orders)</td>
                    <td className="hm-table-highlight">14-day free trial (all features)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Entry paid tier</strong>
                    </td>
                    <td>$8.99–$10.99/mo (Starter — unlimited orders, email automation)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited, all features)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Ex-tax price display / custom sender / HS codes</strong>
                    </td>
                    <td>$29.99/mo ($359.88/yr) — Premium</td>
                    <td className="hm-table-highlight">
                      Ex-tax unit prices &amp; VAT totals included at $9/mo ($89/yr)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Custom template / API / priority tier</strong>
                    </td>
                    <td>$69.99/mo ($839.88/yr) — Ultimate</td>
                    <td className="hm-table-highlight">
                      Single flat plan — no $69.99/mo tier
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>UK HMRC multi-rate VAT &amp; GBP equivalent</strong>
                    </td>
                    <td>Requires configuration / Premium for ex-tax views</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Automatic 0%/5%/20% summary + GBP VAT callout
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>GB→EU export &amp; EU/NI (<code>XI</code>) Reverse Charge</strong>
                    </td>
                    <td>Manual / template-based</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Built-in statutory notices
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sequential Credit Notes (<code>CN-1001</code>)</strong>
                    </td>
                    <td>Refund documents / limited HMRC CN workflow</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Atomic sequential CN referencing original invoice
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Template design</strong>
                    </td>
                    <td>Multiple templates &amp; customisation</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero-code Designer (Modern, Classic HMRC, Bold) + WCAG colours
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>6 EU languages &amp; Unicode TTF</strong>
                    </td>
                    <td>Multi-language support</td>
                    <td className="hm-table-yes hm-table-highlight">
                      6 EU languages + custom JSON overrides + Noto Sans TTF
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk ZIP &amp; VAT Summary CSV</strong>
                    </td>
                    <td>Bulk download / print</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Bulk ZIP + 17-column Excel-safe VAT Summary CSV
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Direct SMTP PDF email attachments</strong>
                    </td>
                    <td className="hm-table-yes">Yes (Starter+)</td>
                    <td className="hm-table-no hm-table-highlight">
                      Signed App Proxy link in Shopify order emails (v1.0)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Pro forma, quotes, HS codes &amp; API</strong>
                    </td>
                    <td className="hm-table-yes">Yes (Premium $29.99 / Ultimate $69.99)</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Peppol / ZUGFeRD XML &amp; live Xero sync</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PII stored at rest</strong>
                    </td>
                    <td>Processes order data for automation</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero customer PII stored at rest (live in-memory)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Annual cost comparison</h2>
            <div className="hm-grid-3">
              <article className="hm-card">
                <div className="hm-small hm-muted">Under 50 latest orders</div>
                <h3 className="hm-h3">Vify Free: $0/yr</h3>
                <p className="hm-small">
                  If you only need basic invoices for up to 50 latest orders and do not need
                  accountant exports or HMRC Credit Notes, Vify Free costs nothing.
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  Need ex-tax displays
                </div>
                <h3 className="hm-h3">Save ~$271/yr</h3>
                <p className="hm-small">
                  Vify Premium: <strong>~$360/yr</strong> ($29.99/mo) vs {APP_NAME}:{" "}
                  <strong>$89/yr</strong> ($9/mo monthly).
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  vs Ultimate tier
                </div>
                <h3 className="hm-h3">Save ~$751/yr</h3>
                <p className="hm-small">
                  Vify Ultimate: <strong>~$840/yr</strong> ($69.99/mo) vs {APP_NAME}:{" "}
                  <strong>$89/yr</strong> ($9/mo monthly).
                </p>
              </article>
            </div>

            <h2>Which app should you pick?</h2>
            <div className="hm-split">
              <div className="hm-card">
                <h3 className="hm-h3">Pick Vify if…</h3>
                <ul className="hm-list">
                  <li>
                    Direct automated email delivery with attached PDF files on Starter
                    ($8.99–$10.99/mo) is a must-have requirement.
                  </li>
                  <li>
                    You stay within Vify&apos;s 50 latest orders free tier and want zero software
                    spend.
                  </li>
                  <li>
                    You need pro forma invoices, HS codes, custom sender emails, or API hooks
                    available on Premium/Ultimate.
                  </li>
                </ul>
              </div>
              <div className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <h3 className="hm-h3">Pick {APP_NAME} if…</h3>
                <ul className="hm-list">
                  <li>
                    You sell in the UK or EU and want ex-tax line breakdowns, HMRC multi-rate
                    summaries, GBP equivalents, and Reverse Charge notices included at $9/mo.
                  </li>
                  <li>
                    You need atomic sequential Credit Notes (<code>CN-1001</code>) for partial
                    and full refunds plus a Bulk ZIP and 17-column VAT Summary CSV.
                  </li>
                  <li>
                    You prefer zero customer PII stored at rest — buyer emails and phone numbers
                    are never queried, and signed links avoid SMTP spam-folder issues.
                  </li>
                </ul>
              </div>
            </div>

            <p className="hm-small">
              Note on email deliverability: Some merchants report automated third-party SMTP
              invoice emails occasionally landing in spam or hitting webhook delays. Using
              Shopify&apos;s own order confirmation email with a signed App Proxy download link
              keeps delivery inside Shopify&apos;s authenticated mail stream.
            </p>

            <h2>More comparisons &amp; free tools</h2>
            <ul>
              <li>
                Compare against Fordeer:{" "}
                <Link href="/compare/fordeer-alternative" className="hm-link">
                  Fordeer vs {APP_NAME}
                </Link>
              </li>
              <li>
                Test your invoice wording in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
              </li>
              <li>
                Model your exact order volume in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
              </li>
              <li>
                Download sample PDFs and the accountant CSV kit on{" "}
                <Link href="/for-accountants" className="hm-link">
                  {APP_NAME} for Accountants
                </Link>{" "}
                or return to the{" "}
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
              Vify comparison FAQ
            </h2>
            <div className="hm-faq-list">
              {VIFY_FAQS.map((item) => (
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
              heading="One flat plan for UK & EU VAT PDFs"
              body={`Skip $29.99–$69.99/mo feature gates. ${APP_NAME} is $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr flat with unlimited orders and a ${PRICING.trialDays}-day free trial.`}
              secondaryLabel="Compare App Costs"
              secondaryHref="/tools/shopify-invoice-app-cost-calculator"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
