import Link from "next/link";
import { Breadcrumbs } from "@/components/shopify/Breadcrumbs";
import { JsonLdScript } from "@/components/shopify/JsonLdScript";
import { SiteFooter } from "@/components/shopify/SiteFooter";
import { SiteNav } from "@/components/shopify/SiteNav";
import {
  APP_NAME,
  APP_PRIVACY_URL,
  CONTACT_EMAIL,
  STUDIO_NAME,
  breadcrumbSchema,
  buildJsonLdGraph,
  shopifyPageMetadata,
} from "@/lib/shopify-data";

export const metadata = shopifyPageMetadata({
  title: `Privacy Policy — ${STUDIO_NAME} & ${APP_NAME}`,
  description:
    "FlatRate VAT Invoices stores zero customer PII at rest. Order and address data are fetched live read-only from Shopify in memory solely to render PDFs and discarded immediately.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const jsonLd = buildJsonLdGraph(
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy" },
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
                { label: "Privacy Policy" },
              ]}
            />
            <div className="hm-badge hm-badge-emerald" style={{ marginBottom: 14 }}>
              Zero customer PII stored at rest
            </div>
            <h1 className="hm-h1-page">Privacy Policy</h1>
            <p className="hm-small">
              Effective date: December 23, 2026 · Operated by {STUDIO_NAME} (United Kingdom) ·
              Aligned with{" "}
              <a
                href={APP_PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hm-link"
              >
                invoices.hillmade.uk/privacy
              </a>
            </p>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-container-narrow hm-prose">
            <div className="hm-alert hm-alert-emerald">
              <strong>Strict data minimization:</strong> {APP_NAME} does <strong>not</strong>{" "}
              store customer names, email addresses, phone numbers, billing addresses, shipping
              addresses, or buyer VAT IDs in our database.
            </div>

            <h2>1. Live, in-memory PDF rendering</h2>
            <p>
              When a merchant downloads a PDF invoice, packing slip, credit note, bulk ZIP, or
              VAT Summary CSV — or when a customer opens a signed download link from an order
              confirmation email — order details are fetched live and read-only from the Shopify
              GraphQL Admin API strictly in memory to generate the document, then discarded
              immediately. Customer email and phone fields are never queried.
            </p>

            <h2>2. What we store</h2>
            <ul>
              <li>
                <strong>Merchant OAuth session:</strong> shop domain, encrypted access/refresh
                tokens, granted scopes, and Shopify session metadata required to authenticate API
                requests.
              </li>
              <li>
                <strong>Merchant branding &amp; configuration:</strong> company name, business
                address, VAT/EORI/company registration numbers, optional logo, colours, language,
                paper size, and template preferences.
              </li>
              <li>
                <strong>Sequential numbering records:</strong> mappings of{" "}
                <code>(shop, orderId) → invoiceNumber</code> and{" "}
                <code>(shop, orderId, refundId) → creditNoteNumber</code> with issue timestamps.
                These records contain zero customer personal data.
              </li>
              <li>
                <strong>Usage counters:</strong> total document download count and whether the
                in-app review banner has been dismissed.
              </li>
            </ul>

            <h2>3. How we use information</h2>
            <p>
              Stored data is used exclusively to operate the app, generate VAT invoices, credit
              notes, packing slips, and CSV exports on demand, maintain sequential invoice
              numbering, verify signed customer download links, and provide merchant support. We
              never sell, rent, or use merchant or customer data for advertising.
            </p>

            <h2>4. Retention, uninstall &amp; GDPR webhooks</h2>
            <ul>
              <li>
                <strong>
                  App uninstall (<code>app/uninstalled</code>):
                </strong>{" "}
                OAuth session tokens are deleted immediately. Merchant branding and invoice
                counters are retained temporarily so an accidental reinstall does not wipe
                sequential invoice numbering.
              </li>
              <li>
                <strong>
                  Shop erasure (<code>shop/redact</code>):
                </strong>{" "}
                Within 48 hours of uninstall, Shopify triggers <code>shop/redact</code>, which
                permanently deletes all sessions, merchant settings, invoice counters, and credit
                note counters for that store.
              </li>
              <li>
                <strong>
                  Customer requests (<code>customers/data_request</code> &amp;{" "}
                  <code>customers/redact</code>):
                </strong>{" "}
                Because we store zero customer PII at rest, there is no customer profile data to
                export or delete from our database.
              </li>
            </ul>

            <h2>5. Security &amp; subprocessors</h2>
            <p>
              All traffic uses TLS 1.2+ encryption in transit. Webhook requests are verified with
              Shopify HMAC-SHA256 signatures, and customer email download links use per-shop
              HMAC-signed tokens to prevent unauthorized access or order enumeration. We never log
              customer addresses, emails, or order payloads to server logs.
            </p>
            <p>Subprocessors used strictly to operate {APP_NAME}:</p>
            <ul>
              <li>
                <strong>Shopify Inc.</strong> — Commerce platform, OAuth, APIs, and Managed
                Pricing billing.
              </li>
              <li>
                <strong>Railway (EU — europe-west4)</strong> — Stateless Node.js runtime hosting for
                PDF generation and API routes.
              </li>
              <li>
                <strong>Railway Managed PostgreSQL (EU — europe-west4)</strong> — Managed database
                storage (encrypted at rest and in transit) for OAuth sessions, merchant settings,
                and numbering records.
              </li>
            </ul>

            <h2>6. Website analytics &amp; free tools</h2>
            <p>
              Our free client-side tools on <code>hillmade.uk</code> (including the{" "}
              <Link href="/tools/vat-invoice-checker">VAT Invoice Rule Checker</Link>) run
              entirely in your browser. Selected rules and values are not transmitted to or saved
              on our servers.
            </p>

            <h2>7. Contact</h2>
            <p>
              For privacy questions, data inquiries, or security reports, contact {STUDIO_NAME}{" "}
              at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
