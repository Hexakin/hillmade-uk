import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav } from "@/components/shopify/SiteNav";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SampleGallery } from "@/components/shopify/SampleGallery";
import { PricingSection } from "@/components/shopify/PricingSection";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import {
  APP_IMAGES,
  APP_NAME,
  APP_STORE_IS_LIVE,
  CORE_FEATURES,
  HOME_FAQS,
  PRICING,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
  SUNSET_DATE,
  buildJsonLdGraph,
  faqSchema,
  organizationSchema,
  shopifyPageMetadata,
  softwareAppSchema,
  websiteSchema,
} from "@/lib/shopify-data";

export const metadata: Metadata = {
  ...shopifyPageMetadata({
    title: "Hillmade · Flat-Rate Shopify Apps | FlatRate VAT Invoices",
    description:
      "Flat-rate, privacy-first Shopify apps built in the UK. Create compliant UK HMRC & EU VAT PDF invoices, credit notes, and packing slips with unlimited orders for $9 USD/month.",
    path: "/",
  }),
  title: {
    absolute: "Hillmade · Flat-Rate Shopify Apps | FlatRate VAT Invoices",
  },
};

const RESOURCE_CARDS = [
  {
    badge: "Flagship App",
    badgeClass: "hm-badge hm-badge-emerald",
    title: "FlatRate VAT Invoices",
    description:
      "Full feature overview, real PDF previews, 6 EU languages, zero-PII architecture, and honest v1.0 scope.",
    href: "/flatrate-vat-invoices",
    cta: "Explore app →",
  },
  {
    badge: "Free Tool",
    badgeClass: "hm-badge hm-badge-emerald",
    title: "UK & EU VAT Rule Checker",
    description:
      "Instant client-side checker for invoice titles, Reverse Charge notices, GBP equivalents, and mandatory fields.",
    href: "/tools/vat-invoice-checker",
    cta: "Launch tool →",
  },
  {
    badge: "Urgent Guide",
    badgeClass: "hm-badge hm-badge-amber",
    title: "Legacy Order Printer Sunset",
    description: `Shopify retires legacy Order Printer on ${SUNSET_DATE}. See the 3-step zero-code migration checklist.`,
    href: "/guides/shopify-legacy-order-printer-migration",
    cta: "Read guide →",
  },
  {
    badge: "Compliance Guide",
    badgeClass: "hm-badge hm-badge-slate",
    title: "UK & EU VAT Invoice Rules",
    description:
      "HMRC mandatory fields, 0%/5%/20% multi-rate summaries, post-Brexit exports, NI (XI) rules, and credit notes.",
    href: "/guides/shopify-uk-eu-vat-invoice-requirements",
    cta: "Read guide →",
  },
  {
    badge: "Comparison",
    badgeClass: "hm-badge hm-badge-slate",
    title: "Order Printer Pro Alternative",
    description:
      "Side-by-side comparison of order caps, flat pricing, Unicode fonts, and zero-code setup.",
    href: "/compare/order-printer-pro-alternative",
    cta: "Compare →",
  },
  {
    badge: "Comparison",
    badgeClass: "hm-badge hm-badge-slate",
    title: "Sufio Alternative",
    description:
      "Honest breakdown of where Sufio fits best (e.g. Peppol e-invoicing) vs FlatRate at $9 USD/mo unlimited.",
    href: "/compare/sufio-alternative",
    cta: "Compare →",
  },
] as const;

export default function HomePage() {
  const jsonLd = buildJsonLdGraph(
    organizationSchema(),
    websiteSchema(),
    softwareAppSchema(),
    faqSchema(HOME_FAQS),
  );

  return (
    <div className="hm-site">
      <JsonLdScript data={jsonLd} />
      <SiteNav />

      <main id="main" className="hm-main">
        {/* Hero */}
        <section className="hm-hero">
          <div className="hm-container hm-hero-grid">
            <div>
              <span className="hm-eyebrow">Hillmade · UK Shopify App Studio</span>
              <h1 className="hm-h1">
                Compliant UK &amp; EU VAT invoices for Shopify. One flat price.
              </h1>
              <p className="hm-lead">
                {APP_NAME} generates HMRC-ready VAT PDF invoices, sequential credit notes, and packing slips with zero coding and unlimited orders for{" "}
                <strong>${PRICING.monthlyUsd} USD/month</strong> or{" "}
                <strong>${PRICING.annualUsd} USD/year</strong>. Zero automatic order-tier upgrades.
              </p>

              <div className="hm-btn-row">
                <a
                  href={SHOPIFY_APP_URL}
                  className="hm-btn hm-btn-primary"
                  {...(APP_STORE_IS_LIVE ? { rel: "noopener noreferrer" } : {})}
                >
                  {PRIMARY_CTA_LABEL}
                </a>
                <Link
                  href="/tools/vat-invoice-checker"
                  className="hm-btn hm-btn-secondary"
                >
                  Try Free VAT Rule Checker
                </Link>
              </div>

              <ul className="hm-trust-row">
                <li>
                  <span className="hm-dot" aria-hidden="true" />
                  {PRICING.trialDays}-day free trial
                </li>
                <li>
                  <span className="hm-dot" aria-hidden="true" />
                  Unlimited orders
                </li>
                <li>
                  <span className="hm-dot" aria-hidden="true" />
                  Zero customer PII stored at rest
                </li>
              </ul>
            </div>

            <div className="hm-hero-media">
              <Image
                src={APP_IMAGES.feature.src}
                alt={APP_IMAGES.feature.alt}
                width={APP_IMAGES.feature.width}
                height={APP_IMAGES.feature.height}
                priority
                sizes="(max-width: 959px) 100vw, 48vw"
                style={{ width: "100%", height: "auto" }}
              />
            </div>
          </div>
        </section>

        {/* Urgent Jan 6, 2027 Sunset Strip */}
        <section className="hm-sunset-strip" aria-label="Shopify legacy Order Printer sunset notice">
          <div className="hm-container hm-sunset-inner">
            <div className="hm-sunset-copy">
              <span className="hm-badge hm-badge-amber">Important deadline</span>
              <span>
                <strong>Shopify retires legacy Order Printer on {SUNSET_DATE}.</strong> Switch to ready-made VAT templates without rewriting Liquid.
              </span>
            </div>
            <Link
              href="/guides/shopify-legacy-order-printer-migration"
              className="hm-link"
              style={{ whiteSpace: "nowrap", color: "#92400e", textDecorationColor: "#d97706" }}
            >
              Read the migration guide →
            </Link>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="hm-section" id="features">
          <div className="hm-container">
            <div className="hm-section-head">
              <span className="hm-eyebrow">Built for UK &amp; EU merchants</span>
              <h2 className="hm-h2">Everything you need for clean VAT invoicing — nothing bloated</h2>
              <p className="hm-body">
                No per-order surcharges, no fragile Liquid templates, and no customer database copies sitting on third-party servers.
              </p>
            </div>

            <div className="hm-grid-3">
              {CORE_FEATURES.map((feature) => (
                <article key={feature.title} className="hm-card">
                  <h3 className="hm-h3">{feature.title}</h3>
                  <p className="hm-body hm-muted" style={{ fontSize: "0.95rem" }}>
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Real PDF Samples */}
        <SampleGallery />

        {/* Pricing */}
        <PricingSection />

        {/* Free Tools & Resources */}
        <section className="hm-section hm-section-alt" id="resources">
          <div className="hm-container">
            <div className="hm-section-head">
              <span className="hm-eyebrow">Free tools &amp; guides</span>
              <h2 className="hm-h2">Practical VAT compliance resources for Shopify stores</h2>
              <p className="hm-body">
                Bookmark our interactive rule checker, prepare for the {SUNSET_DATE} Order Printer sunset, or compare invoice apps side by side.
              </p>
            </div>

            <div className="hm-grid-3">
              {RESOURCE_CARDS.map((card) => (
                <Link key={card.href} href={card.href} className="hm-card hm-card-link">
                  <div>
                    <span className={card.badgeClass}>{card.badge}</span>
                  </div>
                  <h3 className="hm-h3" style={{ marginTop: 4 }}>
                    {card.title}
                  </h3>
                  <p className="hm-small" style={{ flexGrow: 1, margin: 0 }}>
                    {card.description}
                  </p>
                  <span className="hm-small" style={{ color: "var(--hm-accent)", fontWeight: 700, marginTop: 6 }}>
                    {card.cta}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="hm-section" id="faq">
          <div className="hm-container-narrow">
            <div className="hm-section-head">
              <h2 className="hm-h2">Frequently asked questions</h2>
              <p className="hm-body">Straight answers on pricing, privacy, email delivery, and v1.0 scope.</p>
            </div>

            <div className="hm-faq-list">
              {HOME_FAQS.map((item) => (
                <details key={item.question} className="hm-faq-item">
                  <summary>{item.question}</summary>
                  <div className="hm-faq-answer">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <InstallCta />
      </main>

      <SiteFooter />
    </div>
  );
}
