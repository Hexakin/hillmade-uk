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
  title: "Fordeer Invoice Alternative for Shopify — Flat $9/mo Unlimited (2026)",
  description:
    "Honest 2026 comparison of Fordeer Invoice: Order Printer (Free / ~$8.95 / ~$18.95 / ~$49.99–$66.95/mo) vs FlatRate VAT Invoices ($9/mo or $89/yr flat unlimited).",
  path: "/compare/fordeer-alternative",
});

const FORDEER_FAQS = [
  {
    question: "How much does Fordeer Invoice: Order Printer cost in 2026?",
    answer:
      "Fordeer uses a tiered model: Free ($0 for up to 50 branded downloads/mo), Starter (~$8.95/mo), Professional (~$18.95/mo for auto-send PDFs and auto-language), and Premium (~$49.99–$66.95/mo for advanced EU tax/OSS options, custom numbering, and Peppol).",
  },
  {
    question: "Where is Fordeer genuinely the stronger option?",
    answer:
      "If you stay below 50 downloads per month and do not mind Fordeer branding on your PDFs, the Free tier is a quick zero-cost starter. If you specifically need Peppol e-invoicing or automated direct SMTP PDF attachments inside a single app, Fordeer's paid tiers include those features.",
  },
  {
    question: "Why do UK and EU stores look for a Fordeer alternative?",
    answer:
      "On Fordeer, key compliance workflows — including auto-language, advanced EU tax options, and custom invoice numbering — step up to ~$18.95/mo (Pro) or ~$49.99–$66.95/mo (Premium). Merchants also mention UI/cross-sell clutter when they just want clean HMRC/EU PDFs and accountant exports.",
  },
  {
    question: "Does FlatRate VAT Invoices include custom numbering and 6 EU languages on $9/mo?",
    answer:
      "Yes. Custom prefix/date templates ({{PREFIX}}{{YYYY}}-{{MM}}-{{0001}}), sequential Credit Notes (CN-1001), 6 EU languages with Noto Sans Unicode fonts, Bulk ZIP export, and Excel-safe VAT Summary CSV are all included on the single $9 USD/mo ($89 USD/yr) plan.",
  },
  {
    question: "What are FlatRate VAT Invoices' honest v1.0 limits compared to Fordeer Premium?",
    answer:
      "FlatRate v1.0 does not include Peppol/ZUGFeRD XML e-invoicing, direct SMTP PDF file attachments (customers use a signed App Proxy download link in Shopify's order email), or live Xero/FreeAgent API sync (exports use VAT Summary CSV).",
  },
] as const;

export default function FordeerAlternativePage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(FORDEER_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Fordeer Alternative", path: "/compare/fordeer-alternative" },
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
                { label: "Fordeer Alternative" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              2026 pricing comparison · Verified December 2026
            </div>
            <h1 className="hm-h1-page">
              Fordeer Invoice: Order Printer vs {APP_NAME}
            </h1>
            <p className="hm-lead">
              Fordeer offers an approachable freemium entry point under 50 downloads/month, plus
              automated email and Peppol add-ons at higher tiers. For UK and EU stores that want
              clean compliance PDFs without paying ~$18.95–$66.95/mo or wading through upsells,
              here is how both compare.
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
                Compare Annual App Costs
              </Link>
            </div>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Fair disclosure up front:</strong> If you legally need{" "}
              <strong>Peppol e-invoicing</strong> or <strong>direct SMTP PDF attachments</strong>{" "}
              right now, Fordeer&apos;s higher tiers (or Sufio) cover those workflows —{" "}
              {APP_NAME} v1.0 does not include Peppol/ZUGFeRD XML submission, direct SMTP
              attachments, or live Xero/FreeAgent API sync.
            </div>

            <h2>Verified 2026 pricing &amp; feature comparison</h2>
            <p className="hm-small">
              Fordeer pricing verified from public Shopify App Store listings in December 2026
              (approximate USD equivalents where tiers vary by billing cycle). Check the live
              listing for current promotions.
            </p>

            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Tier / Capability</th>
                    <th>Fordeer Invoice: Order Printer</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Free tier</strong>
                    </td>
                    <td className="hm-table-yes">$0 (up to 50 branded downloads/mo)</td>
                    <td className="hm-table-highlight">14-day free trial (unbranded)</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Starter tier</strong>
                    </td>
                    <td>~$8.95/mo</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited, all features)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Auto-send PDFs &amp; auto-language</strong>
                    </td>
                    <td>~$18.95/mo (~$227/yr) — Professional</td>
                    <td className="hm-table-highlight">
                      6 EU languages included ($9/mo); signed email link instead of SMTP
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Advanced EU tax / custom numbering / Peppol</strong>
                    </td>
                    <td>~$49.99–$66.95/mo (~$600–$803/yr) — Premium</td>
                    <td className="hm-table-highlight">
                      Custom numbering &amp; HMRC/EU VAT PDFs included at $9/mo (no Peppol in v1.0)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Custom prefix &amp; sequence tokens</strong>
                    </td>
                    <td>Gated to higher tier</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included — <code>{`{{PREFIX}}{{YYYY}}-{{MM}}-{{0001}}`}</code>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sequential Credit Notes (<code>CN-1001</code>)</strong>
                    </td>
                    <td>Available on paid tiers</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included — atomic CN linked to original invoice
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>UK HMRC multi-rate &amp; GBP VAT equivalent</strong>
                    </td>
                    <td>EU/UK templates (advanced tax gated higher)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Automatic 0%/5%/20% breakdown + GBP equivalent callout
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Interface focus</strong>
                    </td>
                    <td>Broader suite with upsell/cross-sell prompts</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Minimalist embedded Polaris app — zero clutter
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk ZIP &amp; VAT Summary CSV</strong>
                    </td>
                    <td>Bulk download / export</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Bulk ZIP + 17-column Excel-safe VAT Summary CSV
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PII stored at rest</strong>
                    </td>
                    <td>Processes stored order/invoice data</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero customer PII stored at rest (live in-memory)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Peppol e-invoicing</strong>
                    </td>
                    <td className="hm-table-yes">Yes (Premium tier)</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Direct SMTP PDF email attachments</strong>
                    </td>
                    <td className="hm-table-yes">Yes (Pro tier+)</td>
                    <td className="hm-table-no hm-table-highlight">
                      Signed App Proxy link in Shopify order emails (v1.0)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Live Xero / FreeAgent API sync</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-no hm-table-highlight">CSV export only in v1.0</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Annual cost snapshot</h2>
            <div className="hm-grid-3">
              <article className="hm-card">
                <div className="hm-small hm-muted">Under 50 downloads / mo</div>
                <h3 className="hm-h3">Fordeer Free: $0/yr</h3>
                <p className="hm-small">
                  Branded PDFs capped at 50 downloads/month. Practical for testing an early store
                  before paying for invoicing software.
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  vs Fordeer Pro
                </div>
                <h3 className="hm-h3">Save ~$138/yr</h3>
                <p className="hm-small">
                  Fordeer Pro: <strong>~$227/yr</strong> (~$18.95/mo) vs {APP_NAME}:{" "}
                  <strong>$89/yr</strong> ($9/mo monthly).
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  vs Fordeer Premium
                </div>
                <h3 className="hm-h3">Save ~$511–$714/yr</h3>
                <p className="hm-small">
                  Fordeer Premium: <strong>~$600–$803/yr</strong> (~$49.99–$66.95/mo) vs{" "}
                  {APP_NAME}: <strong>$89/yr</strong>.
                </p>
              </article>
            </div>

            <h2>Which app fits your store better?</h2>
            <div className="hm-split">
              <div className="hm-card">
                <h3 className="hm-h3">Pick Fordeer if…</h3>
                <ul className="hm-list">
                  <li>
                    You stay under 50 invoice downloads/month and accept app branding on PDFs.
                  </li>
                  <li>
                    You need Peppol e-invoicing submissions or direct SMTP PDF attachments inside
                    one subscription.
                  </li>
                </ul>
              </div>
              <div className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <h3 className="hm-h3">Pick {APP_NAME} if…</h3>
                <ul className="hm-list">
                  <li>
                    You want zero feature gating — custom <code>INV-</code> numbering, sequential
                    Credit Notes, 6 EU languages + Unicode TTF, Bulk ZIP, and VAT Summary CSV all
                    sit on one flat $9 USD/mo ($89 USD/yr) plan.
                  </li>
                  <li>
                    You want a quiet, clutter-free admin screen with zero upsell banners and zero
                    customer PII stored at rest.
                  </li>
                  <li>
                    You want direct support from an independent UK studio focused exclusively on
                    UK HMRC &amp; EU VAT compliance PDFs.
                  </li>
                </ul>
              </div>
            </div>

            <h2>Related comparisons &amp; free tools</h2>
            <ul>
              <li>
                Also weighing Vify or Sufio? Read{" "}
                <Link href="/compare/vify-alternative" className="hm-link">
                  Vify vs {APP_NAME}
                </Link>{" "}
                and{" "}
                <Link href="/compare/sufio-alternative" className="hm-link">
                  Sufio vs {APP_NAME}
                </Link>
                .
              </li>
              <li>
                Check every app at your exact monthly order volume in the{" "}
                <Link href="/tools/shopify-invoice-app-cost-calculator" className="hm-link">
                  Shopify Invoice App Cost Calculator
                </Link>
                .
              </li>
              <li>
                Verify your legal wording in the{" "}
                <Link href="/tools/vat-invoice-checker" className="hm-link">
                  free VAT Invoice Rule Checker
                </Link>
                .
              </li>
              <li>
                See sample PDFs and the accountant CSV kit on{" "}
                <Link href="/for-accountants" className="hm-link">
                  {APP_NAME} for Accountants
                </Link>{" "}
                and the{" "}
                <Link href="/flatrate-vat-invoices" className="hm-link">
                  {APP_NAME} product page
                </Link>
                .
              </li>
            </ul>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container-narrow">
            <h2 className="hm-h2" style={{ marginBottom: 20 }}>
              Fordeer comparison FAQ
            </h2>
            <div className="hm-faq-list">
              {FORDEER_FAQS.map((item) => (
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
              heading="Zero feature gating, zero upsell clutter"
              body={`Get custom numbering, sequential Credit Notes, 6 EU languages, Bulk ZIP, and VAT Summary CSV for flat $${PRICING.monthlyUsd} USD/mo or $${PRICING.annualUsd} USD/yr — unlimited orders.`}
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
