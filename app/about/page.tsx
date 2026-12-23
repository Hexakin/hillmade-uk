import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { InstallCta } from "@/components/shopify/InstallCta";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_NAME,
  CONTACT_EMAIL,
  FOUNDER_NAME,
  PRICING,
  STUDIO_NAME,
  breadcrumbSchema,
  buildJsonLdGraph,
  organizationSchema,
  shopifyPageMetadata,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: `About ${STUDIO_NAME} — UK Flat-Rate Shopify App Studio`,
  description:
    "Hillmade is an independent UK e-commerce software studio founded by Jonathan Hill, building flat-rate, privacy-first Shopify apps with unlimited orders.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "Predictable flat pricing",
    body: "Store owners shouldn't be punished with automatic plan upgrades after a good weekend or holiday sale. We price clearly and cover unlimited orders.",
  },
  {
    title: "Privacy by architecture",
    body: "If an app doesn't need to store your customers' names, emails, or addresses on an external database, it shouldn't. Live in-memory rendering keeps your exposure minimal.",
  },
  {
    title: "Honest scope, direct support",
    body: "We tell you plainly what a version supports and what it doesn't before you install. When you email support, you talk directly to the builder.",
  },
] as const;

export default function AboutPage() {
  const jsonLd = buildJsonLdGraph(
    organizationSchema(),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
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
                { label: "About" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              Independent UK software studio
            </div>
            <h1 className="hm-h1-page">
              Simple, flat-rate Shopify tools built in the United Kingdom
            </h1>
            <p className="hm-lead">
              {STUDIO_NAME} is an independent e-commerce software studio run by{" "}
              <strong>{FOUNDER_NAME}</strong>. We build focused, dependable Shopify apps that
              solve everyday merchant problems without volume-tier billing traps or unnecessary
              customer data storage.
            </p>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <h2>Why {STUDIO_NAME} started</h2>
            <p>
              UK and EU Shopify merchants face an uncomfortable choice when setting up VAT
              invoices: spend hours wrestling with brittle Liquid templates in a legacy print app,
              or pay recurring fees that jump automatically every time monthly order volume crosses
              an arbitrary threshold.
            </p>
            <p>
              <strong>{APP_NAME}</strong> is our first public Shopify app — built to fix that
              trade-off with a zero-code designer, HMRC and EU multi-rate VAT logic, sequential
              credit notes, six European languages with bundled Unicode fonts, and one flat rate of{" "}
              <strong>
                ${PRICING.monthlyUsd} USD/month or ${PRICING.annualUsd} USD/year
              </strong>{" "}
              covering unlimited orders.
            </p>

            <h2>How we build</h2>
            <div className="hm-grid-3" style={{ marginTop: 8 }}>
              {PRINCIPLES.map((item) => (
                <article key={item.title} className="hm-card">
                  <h3 className="hm-h3">{item.title}</h3>
                  <p className="hm-body hm-muted">{item.body}</p>
                </article>
              ))}
            </div>

            <h2>Get in touch</h2>
            <p>
              Questions about {APP_NAME}, setup help, feature suggestions, or partnerships with
              UK/EU Shopify bookkeepers? Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly. We aim to reply
              within one business day.
            </p>
            <p className="hm-small">
              Looking for technical setup help or FAQ? Visit our{" "}
              <Link href="/support">Support page</Link>. For our zero-PII architecture details,
              read the <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </section>

        <section className="hm-section hm-section-alt">
          <div className="hm-container">
            <InstallCta
              heading={`Explore ${APP_NAME}`}
              body="Flat $9 USD/mo or $89 USD/yr, unlimited orders, 14-day free trial via Shopify Managed Pricing."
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
