import Link from "next/link";
import {
  APP_STORE_IS_LIVE,
  CONTACT_EMAIL,
  HONEST_V1_LIMITS,
  PRICING,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
} from "@/lib/shopify-data";

export interface PricingSectionProps {
  heading?: string;
  subheading?: string;
  showLimits?: boolean;
}

export function PricingSection({
  heading = "Simple flat pricing. Zero order-tier surprises.",
  subheading = "One plan covers every order your store processes, whether you ship 50 or 50,000 orders a month.",
  showLimits = true,
}: PricingSectionProps) {
  return (
    <section className="hm-section" id="pricing">
      <div className="hm-container">
        <div className="hm-section-head">
          <span className="hm-eyebrow">{PRICING.planName}</span>
          <h2 className="hm-h2">{heading}</h2>
          <p className="hm-body">{subheading}</p>
        </div>

        <div className="hm-pricing-card">
          <div>
            <span className="hm-badge hm-badge-emerald">
              {PRICING.trialDays}-day free trial
            </span>
            <div className="hm-price-figure">
              <span className="hm-price-amount">${PRICING.monthlyUsd}</span>
              <span className="hm-price-unit">USD / month</span>
            </div>
            <p className="hm-body" style={{ fontWeight: 600, color: "var(--hm-ink)" }}>
              or ${PRICING.annualUsd} USD / year ({PRICING.annualSavingsLabel})
            </p>
            <p className="hm-small" style={{ marginTop: 10 }}>
              {PRICING.billingNote}
            </p>
            <div className="hm-btn-row" style={{ marginTop: 22 }}>
              <a
                href={SHOPIFY_APP_URL}
                className="hm-btn hm-btn-primary"
                {...(APP_STORE_IS_LIVE ? { rel: "noopener noreferrer" } : {})}
              >
                {APP_STORE_IS_LIVE ? `Start ${PRICING.trialDays}-day free trial` : PRIMARY_CTA_LABEL}
              </a>
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary">
                See full features
              </Link>
            </div>
            {!APP_STORE_IS_LIVE && (
              <p className="hm-small" style={{ marginTop: 12 }}>
                Currently in Shopify App Store review — download real sample PDFs or email{" "}
                <a className="hm-link" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>{" "}
                for early access and a sample CSV.
              </p>
            )}
          </div>

          <ul className="hm-checklist">
            {PRICING.features.map((feat) => (
              <li key={feat}>
                <span className="hm-check-icon" aria-hidden="true">
                  ✓
                </span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {showLimits && (
          <div className="hm-card-muted" style={{ marginTop: 20 }}>
            <h3 className="hm-h3" style={{ fontSize: "0.98rem" }}>
              Honest v1.0 scope (what is not included yet)
            </h3>
            <ul className="hm-list hm-small" style={{ marginTop: 8 }}>
              {HONEST_V1_LIMITS.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
