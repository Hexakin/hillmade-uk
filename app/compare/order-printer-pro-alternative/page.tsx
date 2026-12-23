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
  title: "Order Printer Pro Alternative for Shopify — Flat $9/mo Unlimited",
  description:
    "Fair 2026 comparison of Order Printer Pro vs FlatRate VAT Invoices. Compare pricing tiers (Free/$10/$20/$40/mo vs flat $9/mo or $89/yr unlimited), zero-code designer, Credit Notes, and VAT compliance.",
  path: "/compare/order-printer-pro-alternative",
});

const OPP_FAQS = [
  {
    question: "How much does Order Printer Pro cost compared to FlatRate VAT Invoices in 2026?",
    answer:
      "Order Printer Pro prices by total monthly store orders: Free up to 50 orders/mo, Starter $10/mo (51–500 orders), Growth $20/mo (501–5,000 orders), and Scale $40/mo (5,001–10,000 orders, custom above 10,000). FlatRate VAT Invoices charges a single flat rate of $9 USD/mo or $89 USD/yr (two months free) with unlimited orders and zero automatic order-tier upgrades.",
  },
  {
    question: "Does Order Printer Pro count all store orders or only downloaded invoices?",
    answer:
      "Order Printer Pro bases its billing tier on total monthly store orders, even when only a fraction of customers download a PDF invoice. A store processing 600 orders a month pays $20/mo ($240/yr) on Growth regardless of how many invoices are generated.",
  },
  {
    question: "When is Order Printer Pro the better choice?",
    answer:
      "If your store consistently processes 50 or fewer orders per month, Order Printer Pro's Free plan is a strong zero-cost starting point. It is also well suited if you have a developer who wants full low-level HTML/CSS/Liquid template control and value an established app with 3,000+ reviews.",
  },
  {
    question: "Do I need Liquid skills to customise FlatRate VAT Invoices?",
    answer:
      "No. FlatRate VAT Invoices uses a zero-code Designer with three built-in templates (Modern, Classic HMRC, and Bold), logo upload, brand colours with automatic WCAG contrast checks, and debounced live PDF preview.",
  },
  {
    question: "Does FlatRate VAT Invoices include direct SMTP PDF email attachments?",
    answer:
      "Not in v1.0. Customers download their PDF via a signed HMAC-verified App Proxy link placed in your Shopify order confirmation email. Direct SMTP email attachments and Peppol/ZUGFeRD e-invoicing are outside v1.0 scope.",
  },
] as const;

export default function OrderPrinterProAlternativePage() {
  const jsonLd = buildJsonLdGraph(
    faqSchema(OPP_FAQS),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Order Printer Pro Alternative", path: "/compare/order-printer-pro-alternative" },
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
                { label: "Order Printer Pro Alternative" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              2026 pricing comparison · Verified December 2026
            </div>
            <h1 className="hm-h1-page">
              Order Printer Pro vs {APP_NAME}: fair comparison for Shopify stores
            </h1>
            <p className="hm-lead">
              Order Printer Pro is a respected Shopify invoice app with deep Liquid customisation
              and a free tier under 50 orders/month. Once your store grows past 50 orders,
              however, volume-based pricing kicks in. Here is how both apps compare side by side.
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
            <h2>Side-by-side feature &amp; pricing comparison</h2>
            <p className="hm-small">
              Order Printer Pro pricing verified from{" "}
              <a
                href="https://apps.shopify.com/order-printer-pro"
                target="_blank"
                rel="noopener noreferrer"
              >
                apps.shopify.com/order-printer-pro
              </a>{" "}
              and{" "}
              <a
                href="https://www.orderprinterpro.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                orderprinterpro.com
              </a>{" "}
              (Shop Circle / formerly Forsberg+two). Pricing may change over time.
            </p>

            <div className="hm-table-wrap">
              <table className="hm-table">
                <thead>
                  <tr>
                    <th>Feature / Pricing</th>
                    <th>Order Printer Pro</th>
                    <th className="hm-table-highlight">{APP_NAME}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>0–50 orders / mo</strong>
                    </td>
                    <td className="hm-table-yes">Free ($0)</td>
                    <td className="hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (14-day trial)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>51–500 orders / mo</strong>
                    </td>
                    <td>$10/mo ($120/yr) — Starter</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>501–5,000 orders / mo</strong>
                    </td>
                    <td>$20/mo ($240/yr) — Growth</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>5,001–10,000 orders / mo</strong>
                    </td>
                    <td>$40/mo ($480/yr) — Scale</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Over 10,000 orders / mo</strong>
                    </td>
                    <td>Custom pricing</td>
                    <td className="hm-table-yes hm-table-highlight">
                      $9 USD/mo or $89 USD/yr (unlimited)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Automatic tier bumps</strong>
                    </td>
                    <td className="hm-table-no">Yes — based on total store orders</td>
                    <td className="hm-table-yes hm-table-highlight">Never</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Template editor</strong>
                    </td>
                    <td>HTML / CSS / Liquid template code</td>
                    <td className="hm-table-highlight">
                      Zero-code Designer (Modern, Classic HMRC, Bold) + live PDF preview
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Sequential Credit Notes (CN-1001)</strong>
                    </td>
                    <td className="hm-table-no">No built-in sequential refund Credit Notes</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Included — atomic CN numbering referencing original invoice
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>UK HMRC &amp; EU Reverse Charge notices</strong>
                    </td>
                    <td>Requires Liquid template edits</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Automatic (multi-rate VAT, GB→EU export, EU/NI XI Reverse Charge, GBP
                      equivalent)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Languages &amp; Unicode fonts</strong>
                    </td>
                    <td>Translation strings / custom Liquid</td>
                    <td className="hm-table-highlight">
                      6 EU languages + bundled Noto Sans Unicode TTF fonts
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PDF link</strong>
                    </td>
                    <td className="hm-table-yes">Yes (email &amp; portal link)</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Yes (HMAC-signed App Proxy link in Shopify order emails)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Bulk ZIP &amp; VAT Summary CSV</strong>
                    </td>
                    <td>Bulk PDF print / export</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Bulk PDF ZIP + Excel-safe VAT Summary CSV
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Customer PII stored at rest</strong>
                    </td>
                    <td>Reads live order data</td>
                    <td className="hm-table-yes hm-table-highlight">
                      Zero customer PII stored at rest (in-memory only)
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Direct SMTP PDF email attachments / Peppol</strong>
                    </td>
                    <td className="hm-table-no">No</td>
                    <td className="hm-table-no hm-table-highlight">Not in v1.0</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>App Store maturity</strong>
                    </td>
                    <td className="hm-table-yes">Established (~3,000+ reviews)</td>
                    <td className="hm-table-highlight">Focused v1.0 studio release</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>Annual cost snapshot as your store grows</h2>
            <div className="hm-grid-3">
              <article className="hm-card">
                <div className="hm-small hm-muted">40 orders / mo</div>
                <h3 className="hm-h3">OPP: $0/yr</h3>
                <p className="hm-small">
                  FlatRate: $89/yr. If you are under 50 orders/mo and comfortable editing Liquid,
                  OPP Free is hard to beat on price.
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  600 orders / mo
                </div>
                <h3 className="hm-h3">Save $151/yr</h3>
                <p className="hm-small">
                  OPP Growth: <strong>$240/yr</strong> ($20/mo) vs FlatRate annual:{" "}
                  <strong>$89/yr</strong> ($9/mo monthly).
                </p>
              </article>
              <article className="hm-card" style={{ borderColor: "#0f766e" }}>
                <div className="hm-small" style={{ color: "#0f766e", fontWeight: 700 }}>
                  6,000 orders / mo
                </div>
                <h3 className="hm-h3">Save $391/yr</h3>
                <p className="hm-small">
                  OPP Scale: <strong>$480/yr</strong> ($40/mo) vs FlatRate annual:{" "}
                  <strong>$89/yr</strong> ($9/mo monthly).
                </p>
              </article>
            </div>

            <h2>Which app is right for you?</h2>
            <div className="hm-split">
              <div className="hm-card">
                <h3 className="hm-h3">Pick Order Printer Pro if…</h3>
                <ul className="hm-list">
                  <li>You process 50 or fewer orders per month and want a free plan.</li>
                  <li>
                    You have a developer who wants bespoke HTML/CSS/Liquid layout tinkering.
                  </li>
                  <li>
                    An established App Store history (~3,000+ reviews) is your top requirement.
                  </li>
                </ul>
              </div>
              <div className="hm-card" style={{ borderColor: "#0f766e", background: "#f0fdfa" }}>
                <h3 className="hm-h3">Pick {APP_NAME} if…</h3>
                <ul className="hm-list">
                  <li>
                    You process 51+ orders/mo and want flat $9/mo ($89/yr) unlimited pricing with
                    zero surprise tier upgrades.
                  </li>
                  <li>
                    You want UK HMRC multi-rate VAT, GB→EU export, EU/NI (<code>XI</code>) Reverse
                    Charge, and sequential Credit Notes without writing Liquid.
                  </li>
                  <li>
                    You sell across Europe and need 6 EU languages plus crisp Unicode fonts
                    (Polish, Czech, Greek, Turkish, Nordic, Cyrillic).
                  </li>
                </ul>
              </div>
            </div>

            <p>
              Also evaluating Sufio? Read our fair{" "}
              <Link href="/compare/sufio-alternative">Sufio vs {APP_NAME} comparison</Link> or
              test your store&apos;s VAT wording in the{" "}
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
              {OPP_FAQS.map((item) => (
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
              heading="Stop paying more just because order volume grew"
              body="Switch to flat $9 USD/mo or $89 USD/yr unlimited VAT invoicing — 14-day free trial via Shopify Managed Pricing."
              secondaryLabel="Read Migration Guide"
              secondaryHref="/guides/shopify-legacy-order-printer-migration"
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
