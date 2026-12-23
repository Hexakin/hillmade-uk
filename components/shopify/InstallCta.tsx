import Link from "next/link";
import { APP_NAME, PRICING, SHOPIFY_APP_URL } from "@/lib/shopify-data";

export interface InstallCtaProps {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function InstallCta({
  heading = `Try ${APP_NAME} free for ${PRICING.trialDays} days`,
  body = `Flat $${PRICING.monthlyUsd} USD/month or $${PRICING.annualUsd} USD/year (${PRICING.annualSavingsLabel}). Unlimited orders, zero automatic tier upgrades, and zero customer PII stored at rest.`,
  primaryLabel = "Install on Shopify App Store",
  secondaryLabel = "Try Free VAT Rule Checker",
  secondaryHref = "/tools/vat-invoice-checker",
}: InstallCtaProps) {
  return (
    <section className="hm-section-sm">
      <div className="hm-container">
        <div className="hm-cta-band">
          <div>
            <h2>{heading}</h2>
            <p>{body}</p>
          </div>
          <div className="hm-cta-actions">
            <a
              href={SHOPIFY_APP_URL}
              className="hm-btn hm-cta-btn-light"
              rel="noopener noreferrer"
            >
              {primaryLabel}
            </a>
            <Link href={secondaryHref} className="hm-btn hm-cta-btn-outline">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
