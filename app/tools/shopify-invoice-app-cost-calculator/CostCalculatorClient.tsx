"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  APP_NAME,
  APP_STORE_IS_LIVE,
  PRICING,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
} from "@/lib/shopify-data";

type BillingCycle = "annual" | "monthly";

interface FeatureRequirements {
  creditNotes: boolean;
  multiLangEu: boolean;
  bulkZipCsv: boolean;
  zeroLockouts: boolean;
}

interface CompetitorEstimate {
  id: string;
  name: string;
  planName: string;
  monthlyUsd: number;
  annualUsd: number;
  effectiveMonthlyUsd: number;
  billingNote: string;
  capLabel: string;
  tierReason?: string;
  gaps: string[];
  honestStrength: string;
  isFlatRate?: boolean;
  isFreeTier?: boolean;
  matchesAllSelected: boolean;
}

const VOLUME_PRESETS = [40, 250, 1000, 3000, 7500] as const;

function clampOrders(raw: number): number {
  if (!Number.isFinite(raw)) return 10;
  return Math.max(10, Math.min(10000, Math.round(raw)));
}

function formatUsd(amount: number): string {
  const hasCents = Math.abs(amount - Math.round(amount)) > 0.001;
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  })}`;
}

function calculateEstimates(
  orders: number,
  billing: BillingCycle,
  features: FeatureRequirements,
): CompetitorEstimate[] {
  // 1. FlatRate VAT Invoices (flat unlimited)
  const frAnnual = billing === "annual" ? PRICING.annualUsd : PRICING.monthlyUsd * 12;
  const frMonthlyEq = frAnnual / 12;
  const flatRate: CompetitorEstimate = {
    id: "flatrate",
    name: APP_NAME,
    planName: billing === "annual" ? "FlatRate Unlimited (Annual)" : "FlatRate Unlimited (Monthly)",
    monthlyUsd: billing === "annual" ? frMonthlyEq : PRICING.monthlyUsd,
    annualUsd: frAnnual,
    effectiveMonthlyUsd: frMonthlyEq,
    billingNote:
      billing === "annual"
        ? `$${PRICING.annualUsd}/yr billed annually (2 months free)`
        : `$${PRICING.monthlyUsd}/mo billed monthly (save $${PRICING.monthlyUsd * 12 - PRICING.annualUsd}/yr on annual)`,
    capLabel: "Unlimited orders",
    gaps: [],
    honestStrength:
      "All features included on one flat plan — zero order-tier upgrades. v1.0 uses signed App Proxy download links rather than direct SMTP PDF attachments.",
    isFlatRate: true,
    matchesAllSelected: true,
  };

  // 2. Order Printer Pro (Shop Circle) — priced strictly by total monthly store orders
  let oppPlan = "Free";
  let oppMonthly = 0;
  let oppCap = "Up to 50 orders/mo";
  if (orders > 5000) {
    oppPlan = "Scale";
    oppMonthly = 40;
    oppCap = "5,001–10,000 orders/mo";
  } else if (orders > 500) {
    oppPlan = "Growth";
    oppMonthly = 20;
    oppCap = "501–5,000 orders/mo";
  } else if (orders > 50) {
    oppPlan = "Starter";
    oppMonthly = 10;
    oppCap = "51–500 orders/mo";
  }
  const oppGaps: string[] = [];
  if (features.creditNotes) {
    oppGaps.push("No native sequential Credit Notes");
  }
  if (features.multiLangEu) {
    oppGaps.push("No zero-code EU VAT engine (manual Liquid required)");
  }
  if (features.bulkZipCsv) {
    oppGaps.push("No built-in VAT Summary CSV export");
  }
  if (features.zeroLockouts) {
    oppGaps.push("Auto-upgrades tier on total store orders");
  }
  const orderPrinterPro: CompetitorEstimate = {
    id: "opp",
    name: "Order Printer Pro",
    planName: oppPlan,
    monthlyUsd: oppMonthly,
    annualUsd: oppMonthly * 12,
    effectiveMonthlyUsd: oppMonthly,
    billingNote: oppMonthly === 0 ? "Free tier (monthly)" : "Monthly pricing shown (auto-tiers by total orders)",
    capLabel: oppCap,
    gaps: oppGaps,
    honestStrength:
      "Best if you have ≤50 orders/mo and want a $0 plan, or if you prefer editing raw HTML/CSS/Liquid templates.",
    isFreeTier: oppMonthly === 0,
    matchesAllSelected: oppGaps.length === 0,
  };

  // 3. Sufio: Automatic Invoices — monthly billing only; Pro required for Credit Notes & multi-lang
  let sufioPlan = "Starter";
  let sufioMonthly = 7;
  let sufioCap = "Up to 15 invoices/mo";
  let sufioReason: string | undefined;

  if (orders > 5000) {
    sufioPlan = "Premium";
    sufioMonthly = 129;
    sufioCap = "Unlimited invoices";
  } else if (orders > 50) {
    sufioPlan = "Professional";
    sufioMonthly = 49;
    sufioCap = "Up to 5,000 invoices/mo";
  } else if (orders > 15) {
    sufioPlan = "Growth";
    sufioMonthly = 19;
    sufioCap = "Up to 50 invoices/mo";
  }

  if ((features.creditNotes || features.multiLangEu) && sufioMonthly < 49) {
    sufioPlan = "Professional";
    sufioMonthly = 49;
    sufioCap = "Up to 5,000 invoices/mo";
    sufioReason = "Required for Credit Notes and multi-language EU VAT";
  }

  if (features.zeroLockouts && sufioMonthly < 129) {
    sufioPlan = "Premium";
    sufioMonthly = 129;
    sufioCap = "Unlimited invoices";
    sufioReason =
      "Starter/Growth/Pro lock downloads above the monthly invoice cap — Premium is unlimited";
  }

  const sufioGaps: string[] = [];
  if (features.bulkZipCsv) {
    sufioGaps.push("Bulk PDF export included; verify CSV schema for UK/EU VAT summary");
  }

  const sufio: CompetitorEstimate = {
    id: "sufio",
    name: "Sufio",
    planName: sufioPlan,
    monthlyUsd: sufioMonthly,
    annualUsd: sufioMonthly * 12,
    effectiveMonthlyUsd: sufioMonthly,
    billingNote: "Monthly billing only (+$0.05/doc if using Peppol e-invoicing)",
    capLabel: sufioCap,
    tierReason: sufioReason,
    gaps: sufioGaps,
    honestStrength:
      "Strongest fit if you legally need Peppol/e-invoicing network submissions, direct SMTP PDF attachments with DMARC, or quotes.",
    matchesAllSelected: sufioGaps.length === 0,
  };

  // 4. Vify Order Printer PDF Invoice
  let vifyPlan = "Free";
  let vifyMonthly = 0;
  let vifyCap = "50 latest orders";
  let vifyReason: string | undefined;

  if (orders > 50) {
    vifyPlan = "Starter";
    vifyMonthly = 10.99;
    vifyCap = "Unlimited orders";
  }
  if (features.multiLangEu && vifyMonthly < 29.99) {
    vifyPlan = "Premium";
    vifyMonthly = 29.99;
    vifyCap = "Unlimited orders";
    vifyReason = "Required for ex-tax price display, HS codes & expanded EU invoice fields";
  }

  const vifyGaps: string[] = [];
  if (features.creditNotes) {
    vifyGaps.push("Check refund Credit Note workflow vs dedicated sequential CN-series");
  }
  if (features.bulkZipCsv) {
    vifyGaps.push("Check Excel-safe 17-column VAT Summary CSV availability");
  }

  const vify: CompetitorEstimate = {
    id: "vify",
    name: "Vify",
    planName: vifyPlan,
    monthlyUsd: vifyMonthly,
    annualUsd: vifyMonthly * 12,
    effectiveMonthlyUsd: vifyMonthly,
    billingNote:
      vifyMonthly === 0
        ? "Free tier (50 latest orders)"
        : "Monthly pricing shown (Starter ranges $8.99–$10.99; Ultimate $69.99)",
    capLabel: vifyCap,
    tierReason: vifyReason,
    gaps: vifyGaps,
    honestStrength:
      "Good low-cost choice if automated direct PDF email attachments matter more than HMRC/EU VAT Credit Note tooling.",
    isFreeTier: vifyMonthly === 0,
    matchesAllSelected: vifyGaps.length === 0,
  };

  // 5. Fordeer Invoice: Order Printer
  let fordeerPlan = "Free";
  let fordeerMonthly = 0;
  let fordeerCap = "50 downloads/mo (branded)";
  let fordeerReason: string | undefined;

  if (orders > 50) {
    fordeerPlan = "Starter";
    fordeerMonthly = 8.95;
    fordeerCap = "Paid tier";
  }
  if (features.multiLangEu && fordeerMonthly < 18.95) {
    fordeerPlan = "Pro";
    fordeerMonthly = 18.95;
    fordeerCap = "Auto-language & auto-send";
    fordeerReason = "Auto-language unlocked on Pro ($18.95/mo); advanced EU tax/OSS sits on Premium ($49.99/mo)";
  }
  if (features.creditNotes && fordeerMonthly < 49.99) {
    fordeerPlan = "Premium";
    fordeerMonthly = 49.99;
    fordeerCap = "Advanced EU tax & custom numbering";
    fordeerReason = "Advanced EU tax/OSS, custom numbering & Peppol gated on Premium ($49.99/mo+)";
  }

  const fordeerGaps: string[] = [];
  if (features.bulkZipCsv) {
    fordeerGaps.push("Check Excel-safe VAT Summary CSV availability");
  }

  const fordeer: CompetitorEstimate = {
    id: "fordeer",
    name: "Fordeer",
    planName: fordeerPlan,
    monthlyUsd: fordeerMonthly,
    annualUsd: fordeerMonthly * 12,
    effectiveMonthlyUsd: fordeerMonthly,
    billingNote:
      fordeerMonthly === 0
        ? "Free tier (50 downloads/mo, branded)"
        : "Monthly pricing shown (verified 2026 published ranges)",
    capLabel: fordeerCap,
    tierReason: fordeerReason,
    gaps: fordeerGaps,
    honestStrength:
      "Quick freemium starting point under 50 downloads/mo, or if you later want Peppol on their Premium tier.",
    isFreeTier: fordeerMonthly === 0,
    matchesAllSelected: fordeerGaps.length === 0,
  };

  return [flatRate, orderPrinterPro, sufio, vify, fordeer];
}

export default function CostCalculatorClient() {
  const [orders, setOrders] = useState<number>(1000);
  const [billing, setBilling] = useState<BillingCycle>("annual");
  const [features, setFeatures] = useState<FeatureRequirements>({
    creditNotes: true,
    multiLangEu: true,
    bulkZipCsv: true,
    zeroLockouts: true,
  });

  const estimates = useMemo(
    () => calculateEstimates(orders, billing, features),
    [orders, billing, features],
  );

  const flatRate = estimates[0];
  const opp = estimates[1];
  const sufio = estimates[2];

  const maxAnnual = Math.max(...estimates.map((e) => e.annualUsd), 100);
  const savingsVsOpp = opp.annualUsd - flatRate.annualUsd;
  const savingsVsSufio = sufio.annualUsd - flatRate.annualUsd;

  const isLowVolume = orders <= 50;
  const anyFeatureChecked =
    features.creditNotes || features.multiLangEu || features.bulkZipCsv || features.zeroLockouts;

  function toggleFeature(key: keyof FeatureRequirements) {
    setFeatures((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div style={{ display: "grid", gap: "28px" }}>
      {/* Interactive split layout */}
      <div className="hm-split">
        {/* Left: Controls */}
        <section
          className="hm-card-lg"
          aria-label="Calculator inputs"
          style={{ display: "grid", gap: "22px" }}
        >
          <div>
            <h2 className="hm-h3" style={{ marginBottom: "4px" }}>
              1. Enter your Shopify store profile
            </h2>
            <p className="hm-small" style={{ margin: 0 }}>
              Runs instantly in your browser using verified 2026 published pricing tiers.
            </p>
          </div>

          {/* Monthly order volume */}
          <div className="hm-field">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <label htmlFor="order-volume-number" className="hm-label">
                Monthly Shopify order volume
              </label>
              <span className="hm-badge hm-badge-emerald">
                {orders.toLocaleString("en-US")} orders / mo
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 116px", gap: "12px", alignItems: "center" }}>
              <input
                id="order-volume-slider"
                type="range"
                min={10}
                max={10000}
                step={10}
                value={orders}
                onChange={(e) => setOrders(clampOrders(Number(e.target.value)))}
                aria-label="Monthly Shopify order volume slider"
                style={{ width: "100%", accentColor: "#0f766e", cursor: "pointer" }}
              />
              <input
                id="order-volume-number"
                type="number"
                min={10}
                max={10000}
                step={10}
                className="hm-input"
                value={orders}
                onChange={(e) => setOrders(clampOrders(Number(e.target.value)))}
                style={{ textAlign: "right", fontWeight: 700 }}
              />
            </div>

            <div
              style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}
              role="group"
              aria-label="Quick order volume presets"
            >
              {VOLUME_PRESETS.map((preset) => {
                const active = orders === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setOrders(preset)}
                    className="hm-btn hm-btn-sm"
                    style={{
                      padding: "5px 11px",
                      fontSize: "0.8rem",
                      borderRadius: "999px",
                      background: active ? "var(--hm-accent)" : "var(--hm-surface-muted)",
                      color: active ? "#ffffff" : "var(--hm-ink-secondary)",
                      borderColor: active ? "var(--hm-accent)" : "var(--hm-border)",
                    }}
                    aria-pressed={active}
                  >
                    {preset.toLocaleString("en-US")}/mo
                  </button>
                );
              })}
            </div>
          </div>

          {/* Billing cycle toggle */}
          <div className="hm-field">
            <span className="hm-label" id="billing-cycle-label">
              {APP_NAME} billing cycle
            </span>
            <div className="hm-segmented" role="group" aria-labelledby="billing-cycle-label">
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={billing === "annual"}
                onClick={() => setBilling("annual")}
              >
                Annual ($89/yr · Save 18%)
              </button>
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={billing === "monthly"}
                onClick={() => setBilling("monthly")}
              >
                Monthly ($9/mo)
              </button>
            </div>
            <span className="hm-small">
              Competitor apps shown below are billed monthly based on published 2026 App Store rates.
            </span>
          </div>

          {/* Feature checkboxes */}
          <div className="hm-field" style={{ gap: "10px" }}>
            <span className="hm-label">Required UK &amp; EU invoicing features</span>
            <div style={{ display: "grid", gap: "8px" }}>
              {[
                {
                  key: "creditNotes" as const,
                  title: "Sequential Credit Notes for refunds",
                  hint: "Atomic CN-series numbering linked to original invoices (unlocks Sufio Pro $49/mo & Fordeer Premium $49.99/mo).",
                },
                {
                  key: "multiLangEu" as const,
                  title: "Multi-language EU VAT",
                  hint: "EU languages, Unicode characters & Reverse Charge / ex-tax notices (unlocks Sufio Pro $49/mo, Vify Premium $29.99/mo, Fordeer Pro $18.95/mo).",
                },
                {
                  key: "bulkZipCsv" as const,
                  title: "Bulk ZIP & VAT Summary CSV",
                  hint: "Quarter-end ZIP archives and Excel-safe CSV exports for Xero, FreeAgent, or QuickBooks.",
                },
                {
                  key: "zeroLockouts" as const,
                  title: "Zero order-cap lockouts",
                  hint: "Never block invoice downloads during busy months (requires Sufio Premium $129/mo for unlimited docs).",
                },
              ].map((item) => (
                <label
                  key={item.key}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "11px 13px",
                    borderRadius: "var(--hm-radius-sm)",
                    border: features[item.key]
                      ? "1px solid var(--hm-accent-border)"
                      : "1px solid var(--hm-border-subtle)",
                    background: features[item.key] ? "var(--hm-accent-soft)" : "var(--hm-bg)",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={features[item.key]}
                    onChange={() => toggleFeature(item.key)}
                    style={{
                      marginTop: "3px",
                      width: "16px",
                      height: "16px",
                      accentColor: "#0f766e",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ display: "grid", gap: "2px" }}>
                    <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--hm-ink)" }}>
                      {item.title}
                    </span>
                    <span className="hm-small" style={{ fontSize: "0.8rem", lineHeight: 1.45 }}>
                      {item.hint}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Instant Cost Summary & Savings */}
        <section
          className="hm-result-panel"
          aria-live="polite"
          aria-label="Annual cost savings summary"
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <span
              className="hm-small"
              style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}
            >
              2. Your annual USD estimate
            </span>
            <span className="hm-badge hm-badge-emerald">
              {orders.toLocaleString("en-US")} orders / mo
            </span>
          </div>

          {/* Honest low-volume free-tier callout */}
          {isLowVolume && (
            <div className="hm-alert hm-alert-amber" style={{ padding: "14px 16px" }}>
              <strong style={{ display: "block", marginBottom: "4px" }}>
                Honest tip for stores under 50 orders/month
              </strong>
              <span>
                At {orders} orders/mo, free tiers from <strong>Order Printer Pro</strong>,{" "}
                <strong>Vify</strong>, or <strong>Fordeer</strong> cost <strong>$0/year</strong> if
                you only need simple, basic PDFs. Pay for {APP_NAME} (
                <strong>{formatUsd(flatRate.annualUsd)}/yr</strong>) only if you specifically need
                zero-code HMRC/EU VAT rules, sequential Credit Notes, Bulk ZIP, or a VAT Summary CSV.
              </span>
            </div>
          )}

          {/* Hero savings cards */}
          <div className="hm-grid-2" style={{ gap: "12px" }}>
            <div
              className="hm-card-muted"
              style={{
                padding: "16px",
                background: savingsVsOpp > 0 ? "var(--hm-accent-soft)" : "var(--hm-surface-muted)",
                borderColor: savingsVsOpp > 0 ? "var(--hm-accent-border)" : "var(--hm-border-subtle)",
              }}
            >
              <span className="hm-small" style={{ display: "block", fontWeight: 700 }}>
                vs Order Printer Pro ({opp.planName})
              </span>
              <strong
                style={{
                  display: "block",
                  fontSize: "1.65rem",
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  marginBlock: "4px",
                  color: savingsVsOpp > 0 ? "var(--hm-accent)" : "var(--hm-ink)",
                }}
              >
                {savingsVsOpp > 0
                  ? `Save ${formatUsd(savingsVsOpp)}/yr`
                  : savingsVsOpp === 0
                  ? "Same price"
                  : `${formatUsd(Math.abs(savingsVsOpp))}/yr more`}
              </strong>
              <span className="hm-small" style={{ fontSize: "0.8rem" }}>
                {formatUsd(flatRate.annualUsd)}/yr vs {formatUsd(opp.annualUsd)}/yr
              </span>
            </div>

            <div
              className="hm-card-muted"
              style={{
                padding: "16px",
                background: savingsVsSufio > 0 ? "var(--hm-accent-soft)" : "var(--hm-surface-muted)",
                borderColor:
                  savingsVsSufio > 0 ? "var(--hm-accent-border)" : "var(--hm-border-subtle)",
              }}
            >
              <span className="hm-small" style={{ display: "block", fontWeight: 700 }}>
                vs Sufio ({sufio.planName})
              </span>
              <strong
                style={{
                  display: "block",
                  fontSize: "1.65rem",
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  marginBlock: "4px",
                  color: savingsVsSufio > 0 ? "var(--hm-accent)" : "var(--hm-ink)",
                }}
              >
                {savingsVsSufio > 0
                  ? `Save ${formatUsd(savingsVsSufio)}/yr`
                  : savingsVsSufio === 0
                  ? "Same price"
                  : `${formatUsd(Math.abs(savingsVsSufio))}/yr more`}
              </strong>
              <span className="hm-small" style={{ fontSize: "0.8rem" }}>
                {formatUsd(flatRate.annualUsd)}/yr vs {formatUsd(sufio.annualUsd)}/yr
              </span>
            </div>
          </div>

          {/* Visual annual cost bar chart */}
          <div style={{ display: "grid", gap: "12px" }}>
            <h3 className="hm-h3" style={{ fontSize: "0.96rem", margin: 0 }}>
              Annual USD cost comparison
            </h3>
            <div style={{ display: "grid", gap: "11px" }}>
              {estimates.map((app) => {
                const widthPct = app.annualUsd === 0 ? 0 : Math.max(4, (app.annualUsd / maxAnnual) * 100);
                return (
                  <div key={app.id} style={{ display: "grid", gap: "4px" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "8px",
                        fontSize: "0.88rem",
                      }}
                    >
                      <span style={{ fontWeight: app.isFlatRate ? 800 : 600, color: "var(--hm-ink)" }}>
                        {app.name}{" "}
                        <span className="hm-small" style={{ fontWeight: 500 }}>
                          ({app.planName})
                        </span>
                      </span>
                      <span
                        style={{
                          fontWeight: 700,
                          color: app.isFlatRate
                            ? "var(--hm-accent)"
                            : app.annualUsd === 0
                            ? "#115e59"
                            : "var(--hm-ink)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {formatUsd(app.annualUsd)}/yr
                        {billing === "monthly" && app.annualUsd > 0 ? (
                          <span className="hm-small" style={{ fontWeight: 500 }}>
                            {" "}
                            ({formatUsd(app.effectiveMonthlyUsd)}/mo)
                          </span>
                        ) : null}
                      </span>
                    </div>
                    <div
                      style={{
                        height: "12px",
                        borderRadius: "999px",
                        background: "var(--hm-surface-muted)",
                        overflow: "hidden",
                        border: "1px solid var(--hm-border-subtle)",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${widthPct}%`,
                          borderRadius: "999px",
                          background: app.isFlatRate ? "#0f766e" : "#94a3b8",
                          transition: "width 220ms ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {!isLowVolume && anyFeatureChecked && (
            <p className="hm-small" style={{ margin: 0 }}>
              <strong>Why the gap widens at {orders.toLocaleString("en-US")} orders/mo:</strong>{" "}
              {APP_NAME} includes unlimited orders, sequential Credit Notes, 6 EU languages with
              Noto Sans Unicode fonts, Bulk ZIP, and VAT Summary CSV at one flat rate — while most
              competitors bump tiers on total order volume or lock compliance features behind higher
              monthly plans.
            </p>
          )}

          {/* CTA */}
          <div
            style={{
              background: "var(--hm-accent-soft)",
              border: "1px solid var(--hm-accent-border)",
              borderRadius: "var(--hm-radius)",
              padding: "16px 18px",
              display: "grid",
              gap: "10px",
            }}
          >
            <div>
              <strong style={{ color: "#134e4a", display: "block", marginBottom: "3px" }}>
                Lock in {formatUsd(flatRate.annualUsd)}/year flat — unlimited orders
              </strong>
              <span className="hm-small" style={{ color: "#134e4a" }}>
                {PRICING.trialDays}-day free trial via Shopify Managed Pricing. Zero automatic
                volume upgrades and zero customer PII stored at rest.
              </span>
            </div>
            <div className="hm-btn-row">
              <a
                href={SHOPIFY_APP_URL}
                className="hm-btn hm-btn-primary hm-btn-sm"
                {...(APP_STORE_IS_LIVE ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {APP_STORE_IS_LIVE ? `Try free for ${PRICING.trialDays} days` : PRIMARY_CTA_LABEL}
              </a>
              <Link href="/for-accountants" className="hm-btn hm-btn-secondary hm-btn-sm">
                Download Sample PDFs &amp; CSV
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Detailed side-by-side breakdown table */}
      <section aria-label="Detailed 2026 plan breakdown" style={{ display: "grid", gap: "14px" }}>
        <div>
          <h2 className="hm-h2" style={{ marginBottom: "6px" }}>
            Matched plan breakdown at {orders.toLocaleString("en-US")} orders/month
          </h2>
          <p className="hm-small" style={{ margin: 0 }}>
            Verified 2026 published Shopify App Store pricing in USD (excluding optional
            e-invoicing per-document fees or taxes). Always double-check live App Store listings
            before subscribing.
          </p>
        </div>

        <div className="hm-table-wrap">
          <table className="hm-table">
            <thead>
              <tr>
                <th>App &amp; Matched Tier</th>
                <th>Monthly</th>
                <th>Annual (USD)</th>
                <th>Limit / Cap</th>
                <th>Notes &amp; Feature Fit</th>
              </tr>
            </thead>
            <tbody>
              {estimates.map((app) => (
                <tr key={app.id} className={app.isFlatRate ? "hm-table-highlight" : undefined}>
                  <td>
                    <strong>{app.name}</strong>
                    <div className="hm-small">{app.planName}</div>
                    {app.tierReason && (
                      <div
                        className="hm-small"
                        style={{ color: "#92400e", fontSize: "0.78rem", marginTop: "3px" }}
                      >
                        {app.tierReason}
                      </div>
                    )}
                  </td>
                  <td style={{ whiteSpace: "nowrap", fontWeight: 700 }}>
                    {formatUsd(app.effectiveMonthlyUsd)}/mo
                  </td>
                  <td
                    style={{
                      whiteSpace: "nowrap",
                      fontWeight: 800,
                      color: app.isFlatRate ? "var(--hm-accent)" : "var(--hm-ink)",
                    }}
                  >
                    {formatUsd(app.annualUsd)}/yr
                  </td>
                  <td className="hm-small">{app.capLabel}</td>
                  <td>
                    <div className="hm-small" style={{ color: "var(--hm-ink-secondary)" }}>
                      {app.honestStrength}
                    </div>
                    {app.gaps.length > 0 && (
                      <ul
                        style={{
                          margin: "6px 0 0",
                          paddingLeft: "16px",
                          fontSize: "0.8rem",
                          color: "#92400e",
                        }}
                      >
                        {app.gaps.map((gap) => (
                          <li key={gap}>{gap}</li>
                        ))}
                      </ul>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
