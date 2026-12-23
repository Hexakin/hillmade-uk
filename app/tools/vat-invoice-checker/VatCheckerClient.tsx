"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { APP_NAME, APP_STORE_IS_LIVE, PRICING, PRIMARY_CTA_LABEL, SHOPIFY_APP_URL } from "@/lib/shopify-data";

type SellerLocation = "GB" | "XI" | "EU";
type VatRegistered = "yes" | "no";
type BuyerLocation = "UK" | "EU" | "ROW";
type BuyerHasVatId = "yes" | "no";
type OrderCurrency = "GBP" | "EUR" | "OTHER";
type DocumentScenario = "order" | "refund";

interface VatCheckInput {
  sellerLocation: SellerLocation;
  vatRegistered: VatRegistered;
  buyerLocation: BuyerLocation;
  buyerHasVatId: BuyerHasVatId;
  currency: OrderCurrency;
  scenario: DocumentScenario;
}

interface VatCheckResult {
  documentTitle: "VAT INVOICE" | "INVOICE" | "CREDIT NOTE";
  titleTone: "emerald" | "slate" | "amber";
  treatmentLabel: string;
  rateSummary: string;
  legalNotice: string;
  legalNoticeHint?: string;
  secondaryNotice?: {
    label: string;
    text: string;
  };
  currencyAlert?: {
    tone: "amber" | "emerald";
    heading: string;
    body: string;
  };
  keyNotes: string[];
  checklist: string[];
  b2bRelevant: boolean;
}

interface Preset {
  label: string;
  input: VatCheckInput;
}

const PRESETS: readonly Preset[] = [
  {
    label: "UK B2C (20%)",
    input: {
      sellerLocation: "GB",
      vatRegistered: "yes",
      buyerLocation: "UK",
      buyerHasVatId: "no",
      currency: "GBP",
      scenario: "order",
    },
  },
  {
    label: "GB → EU export",
    input: {
      sellerLocation: "GB",
      vatRegistered: "yes",
      buyerLocation: "EU",
      buyerHasVatId: "no",
      currency: "EUR",
      scenario: "order",
    },
  },
  {
    label: "NI (XI) → EU B2B",
    input: {
      sellerLocation: "XI",
      vatRegistered: "yes",
      buyerLocation: "EU",
      buyerHasVatId: "yes",
      currency: "EUR",
      scenario: "order",
    },
  },
  {
    label: "EU B2B Reverse Charge",
    input: {
      sellerLocation: "EU",
      vatRegistered: "yes",
      buyerLocation: "EU",
      buyerHasVatId: "yes",
      currency: "EUR",
      scenario: "order",
    },
  },
  {
    label: "UK refund credit note",
    input: {
      sellerLocation: "GB",
      vatRegistered: "yes",
      buyerLocation: "UK",
      buyerHasVatId: "no",
      currency: "GBP",
      scenario: "refund",
    },
  },
];

function isB2bVatIdRelevant(input: VatCheckInput): boolean {
  if (input.vatRegistered === "no") return false;
  if (input.buyerLocation === "EU") return true;
  if (input.sellerLocation === "EU" && input.buyerLocation === "UK") return true;
  return false;
}

function evaluateVatRule(input: VatCheckInput): VatCheckResult {
  const { sellerLocation, vatRegistered, buyerLocation, buyerHasVatId, currency, scenario } = input;
  const isRefund = scenario === "refund";
  const b2bRelevant = isB2bVatIdRelevant(input);
  const sellerIsUk = sellerLocation === "GB" || sellerLocation === "XI";

  // Non-VAT registered seller
  if (vatRegistered === "no") {
    const baseNotice = isRefund
      ? "Credit note issued against original invoice [INV-1001]. Supplier is not VAT registered; no VAT was charged or credited on this document."
      : "Supplier is not VAT registered. No VAT has been charged on this invoice.";

    const checklist = isRefund
      ? [
          "Title the document clearly as CREDIT NOTE (not VAT Credit Note or VAT Invoice)",
          "Unique sequential credit note number (e.g. CN-1001)",
          "Reference to the original invoice number and issue date",
          "Seller legal name, trading name (if any), and business address",
          "Customer name and billing/shipping address",
          "Credit note issue date and reason for the refund",
          "Refunded line items, quantities, and total amount credited (no VAT breakdown)",
        ]
      : [
          "Title the document INVOICE — never use the words 'VAT INVOICE'",
          "Unique sequential invoice number (e.g. INV-1001)",
          "Seller legal name (sole trader or limited company) and business address",
          "Customer name and billing/shipping address",
          "Invoice issue date (and supply date if different)",
          "Clear description of goods or services, quantities, and unit prices",
          "Total amount payable — do NOT show a VAT number, VAT rate, or VAT amount",
        ];

    return {
      documentTitle: isRefund ? "CREDIT NOTE" : "INVOICE",
      titleTone: isRefund ? "amber" : "slate",
      treatmentLabel: isRefund
        ? "Non-VAT Registered Credit Note"
        : "Non-VAT Registered Invoice",
      rateSummary: "No VAT charged (seller not VAT registered)",
      legalNotice: baseNotice,
      currencyAlert:
        sellerIsUk && currency !== "GBP"
          ? {
              tone: "emerald",
              heading: "Foreign-currency note (non-VAT registered)",
              body: "HMRC's sterling VAT equivalent invoice rule applies only to VAT-registered businesses charging UK VAT. Still track your rolling 12-month taxable turnover in GBP against the £90,000 UK VAT registration threshold.",
            }
          : undefined,
      keyNotes: [
        "Charging or displaying VAT when you are not registered is an offence under HMRC and EU VAT rules.",
        "If you sell to EU consumers or UK buyers from abroad, check whether local distance-selling or import VAT rules apply separately from your home registration.",
      ],
      checklist,
      b2bRelevant: false,
    };
  }

  // VAT-registered sellers
  let treatmentLabel = "";
  let rateSummary = "";
  let baseNotice = "";
  let legalNoticeHint: string | undefined;
  let secondaryNotice: VatCheckResult["secondaryNotice"];
  let currencyAlert: VatCheckResult["currencyAlert"];
  const keyNotes: string[] = [];
  let includeBuyerVatId = false;
  let includeProofOfExport = false;
  let includeSellerEori = false;
  let includeXiPrefixNote = false;
  let chargesUkVat = false;

  if (sellerLocation === "GB" && buyerLocation === "UK") {
    treatmentLabel = "Standard UK Multi-Rate VAT";
    rateSummary = "20% Standard · 5% Reduced · 0% Zero-Rated (per item)";
    baseNotice =
      "UK domestic supply. VAT is charged at the applicable HMRC rate (20% standard, 5% reduced, or 0% zero-rated) shown per line item and summarised in the VAT breakdown table.";
    chargesUkVat = true;
    keyNotes.push(
      "If an order mixes rates (for example, 20% standard items and 0% zero-rated children's clothing or books), group each rate separately in a VAT summary table.",
      "Discounts must reduce the taxable net value before VAT is calculated, and shipping generally follows the VAT liability of the goods supplied (or standard rate when mixed — confirm with your accountant).",
    );
  } else if (sellerLocation === "GB" && buyerLocation === "EU") {
    if (buyerHasVatId === "yes") {
      treatmentLabel = "Post-Brexit GB → EU Export (0% Goods / B2B Notice)";
      rateSummary = "0% Zero-Rated Export (goods) / Outside Scope (B2B services)";
      baseNotice =
        "Zero-rated export of goods from the United Kingdom. Customer is responsible for any import VAT, duties, or local taxes on arrival.";
      legalNoticeHint =
        "Use the goods export notice above for physical Shopify shipments. If supplying B2B services instead of goods, use the services notice below.";
      secondaryNotice = {
        label: "Alternative notice — B2B services only",
        text: "Outside the scope of UK VAT (place of supply rule). Customer is responsible for accounting for VAT under the reverse charge mechanism in their EU member state.",
      };
      includeBuyerVatId = true;
      includeProofOfExport = true;
      includeSellerEori = true;
      keyNotes.push(
        "Since Brexit, Great Britain (GB) is outside the EU VAT area. Physical goods sent from GB to an EU business are treated as a zero-rated export — not an intra-EU supply.",
        "Always print your GB EORI number alongside your UK VAT number on commercial export paperwork, and show the buyer's EU VAT ID if supplied.",
      );
    } else {
      treatmentLabel = "Post-Brexit GB → EU Zero-Rated Export";
      rateSummary = "0% Zero-Rated Export (unless shipped under IOSS)";
      baseNotice =
        "Zero-rated export of goods from the United Kingdom. Customer is responsible for any import VAT, duties, or local taxes on arrival.";
      includeProofOfExport = true;
      includeSellerEori = true;
      keyNotes.push(
        "If you sell B2C goods valued at €150 or less under the EU Import One-Stop Shop (IOSS), charge destination-country EU VAT at checkout instead of zero-rating.",
        "Keep official or commercial evidence of export (courier tracking and customs declaration) within 3 months to justify 0% export VAT during an HMRC inspection.",
      );
    }
  } else if (sellerLocation === "GB" && buyerLocation === "ROW") {
    treatmentLabel = "Zero-Rated Export (Outside UK)";
    rateSummary = "0% Zero-Rated Export";
    baseNotice =
      "Zero-rated export of goods from the United Kingdom. Customer is responsible for any import VAT, duties, or local taxes on arrival.";
    includeProofOfExport = true;
    includeSellerEori = true;
    keyNotes.push(
      "Retain official or commercial proof of export (for example, carrier dispatch and delivery records) for 6 years in line with HMRC record-keeping rules.",
      "If shipping DDP (Delivered Duty Paid), separate import duties clearly from product net totals so they are never mixed into VAT.",
    );
  } else if (sellerLocation === "XI" && buyerLocation === "UK") {
    treatmentLabel = "Standard UK Domestic VAT (Northern Ireland)";
    rateSummary = "20% Standard · 5% Reduced · 0% Zero-Rated (per item)";
    baseNotice =
      "UK domestic supply. VAT is charged at the applicable HMRC rate (20% standard, 5% reduced, or 0% zero-rated) shown per line item and summarised in the VAT breakdown table.";
    chargesUkVat = true;
    keyNotes.push(
      "Under the Windsor Framework, goods moved between Northern Ireland (XI) and Great Britain (GB) follow standard UK HMRC VAT invoice rules.",
      "Show separate rate buckets when an order combines 20%, 5%, and 0% rated items.",
    );
  } else if (sellerLocation === "XI" && buyerLocation === "EU") {
    includeXiPrefixNote = true;
    if (buyerHasVatId === "yes") {
      treatmentLabel = "NI (XI) → EU B2B Reverse Charge";
      rateSummary = "0% Zero-Rated Intra-EU B2B Supply (Reverse Charge)";
      baseNotice =
        "Reverse charge: Intra-EU B2B supply of goods from Northern Ireland (XI). Customer is responsible for accounting for VAT in the destination member state (EU VAT Directive 2006/112/EC).";
      includeBuyerVatId = true;
      includeProofOfExport = true;
      keyNotes.push(
        "Under the Windsor Framework, Northern Ireland remains in the EU VAT area for goods only. Use your XI-prefixed VAT number — not GB — on intra-EU goods invoices.",
        "Validate the customer's EU VAT ID using the EU VIES portal before issuing a zero-rated invoice, and retain proof that goods left Northern Ireland.",
        "Cross-border services from Northern Ireland follow Great Britain (GB) rules, not EU goods rules.",
      );
    } else {
      treatmentLabel = "NI (XI) → EU B2C Distance Sale";
      rateSummary = "Applicable home (NI/UK) or destination EU OSS VAT rate";
      baseNotice =
        "Intra-EU B2C supply of goods from Northern Ireland (XI). VAT is charged at the applicable UK/NI rate or destination EU member state rate under OSS, as shown in the VAT breakdown table.";
      chargesUkVat = true;
      keyNotes.push(
        "Once total cross-border EU B2C distance sales exceed €10,000 per year, register for EU OSS (or locally in each country) and charge the customer's destination VAT rate.",
        "Use your XI-prefixed VAT number on EU goods invoices and include a per-rate VAT summary table.",
      );
    }
  } else if (sellerLocation === "XI" && buyerLocation === "ROW") {
    treatmentLabel = "Zero-Rated Export (Outside UK & EU)";
    rateSummary = "0% Zero-Rated Export";
    baseNotice =
      "Zero-rated export of goods from the United Kingdom (Northern Ireland). Customer is responsible for any import VAT, duties, or local taxes on arrival.";
    includeProofOfExport = true;
    includeSellerEori = true;
    keyNotes.push(
      "Retain official or commercial evidence of export showing the goods left Northern Ireland for a non-UK, non-EU destination.",
    );
  } else if (sellerLocation === "EU" && buyerLocation === "EU") {
    if (buyerHasVatId === "yes") {
      treatmentLabel = "Intra-EU B2B Reverse Charge";
      rateSummary = "0% Reverse Charge (customer accounts for VAT)";
      baseNotice =
        "Reverse charge: Intra-EU B2B supply. Customer is responsible for accounting for VAT in the destination member state (Article 194 / 196, EU VAT Directive 2006/112/EC).";
      includeBuyerVatId = true;
      keyNotes.push(
        "Applies to cross-border supplies between two different EU member states when the buyer provides a valid EU VAT ID. If the buyer is in the same member state as your business, charge local domestic VAT instead.",
        "Verify the buyer's VAT ID via the EU VIES service and keep evidence of the check alongside the order record. For goods, also retain proof of cross-border dispatch.",
      );
    } else {
      treatmentLabel = "EU Domestic / OSS B2C VAT";
      rateSummary = "Applicable home or destination EU member state VAT rate";
      baseNotice =
        "EU B2C supply. VAT is charged at the applicable domestic rate (or destination member state rate under OSS) shown per line item and summarised in the VAT breakdown table.";
      keyNotes.push(
        "Above the €10,000 EU-wide annual cross-border B2C threshold, charge destination-country VAT via the One Stop Shop (OSS) and show the applied rate per line item.",
        "If selling within your own EU member state, always charge your local domestic VAT rate (or reduced rate for eligible goods).",
      );
    }
  } else if (sellerLocation === "EU" && buyerLocation === "UK") {
    if (buyerHasVatId === "yes") {
      treatmentLabel = "EU → UK Export (0% Goods / B2B Notice)";
      rateSummary = "0% Zero-Rated Export (Article 146)";
      baseNotice =
        "Zero-rated export of goods outside the EU (Article 146, EU VAT Directive 2006/112/EC). Customer is responsible for any UK import VAT, duties, or local taxes on arrival.";
      legalNoticeHint =
        "For physical goods sent to the UK, retain customs/carrier proof of export. For B2B services, use the alternative wording below.";
      secondaryNotice = {
        label: "Alternative notice — B2B services only",
        text: "Outside the scope of EU VAT (reverse charge). Recipient is responsible for accounting for UK VAT under the domestic reverse charge rules.",
      };
      includeBuyerVatId = true;
      includeProofOfExport = true;
      includeSellerEori = true;
      keyNotes.push(
        "If shipping physical goods worth £135 or less into the UK, check HMRC's overseas-seller consignment rules — you may need to register for UK VAT and charge UK VAT at checkout unless selling to a VAT-registered UK business who provides their GB VAT ID.",
      );
    } else {
      treatmentLabel = "EU → UK Zero-Rated Export";
      rateSummary = "0% Zero-Rated Export (check £135 UK B2C rule)";
      baseNotice =
        "Zero-rated export of goods outside the EU (Article 146, EU VAT Directive 2006/112/EC). Customer is responsible for any UK import VAT, duties, or local taxes on arrival.";
      includeProofOfExport = true;
      includeSellerEori = true;
      keyNotes.push(
        "Important UK B2C rule: for physical consignments valued at £135 or less sold directly to UK consumers, HMRC may require overseas sellers to register for UK VAT and collect 20% UK VAT at checkout instead of zero-rating.",
      );
    }
  } else {
    // EU -> ROW
    treatmentLabel = "Zero-Rated Export Outside the EU";
    rateSummary = "0% Zero-Rated Export (Article 146)";
    baseNotice =
      "Zero-rated export of goods outside the EU (Article 146, EU VAT Directive 2006/112/EC). Customer is responsible for any import VAT, duties, or local taxes on arrival.";
    includeProofOfExport = true;
    includeSellerEori = true;
    keyNotes.push(
      "Retain official customs export documentation confirming the goods exited EU territory to support zero-rated treatment.",
    );
  }

  // Foreign-currency alerts
  if (sellerIsUk && currency !== "GBP") {
    if (chargesUkVat) {
      currencyAlert = {
        tone: "amber",
        heading: "HMRC foreign-currency requirement: show GBP (£) VAT equivalent",
        body: "When a UK VAT-registered seller issues a VAT invoice charging UK VAT in EUR, USD, or any non-GBP currency, HMRC (VAT Notice 700, section 16.3) requires the total VAT payable — and recommends net totals — to be shown in GBP sterling using an HMRC-accepted exchange rate.",
      };
    } else {
      currencyAlert = {
        tone: "emerald",
        heading: "Foreign-currency reporting note (0% / zero-rated order)",
        body: "Because no UK VAT is payable on this zero-rated/reverse-charge order, the HMRC sterling VAT payable callout is £0.00. However, record the GBP sterling equivalent of the net sale total for Box 6 of your UK VAT return.",
      };
    }
  } else if (sellerLocation === "EU" && currency !== "EUR") {
    currencyAlert = {
      tone: "amber",
      heading: "EU foreign-currency reporting note",
      body: "Under Article 230 of the EU VAT Directive, the VAT amount to be paid must be expressed in the national currency of the EU member state where VAT is due (e.g. EUR, PLN, SEK, or CZK) using an accepted ECB or national central-bank exchange rate.",
    };
  }

  // Refund transformation
  const finalNotice = isRefund
    ? `Credit note issued against original invoice [INV-1001] for refunded goods/services. VAT is adjusted proportionally to the refunded amount. ${baseNotice}`
    : baseNotice;

  const finalTreatment = isRefund ? `${treatmentLabel} (Refund)` : treatmentLabel;

  const checklist: string[] = isRefund
    ? [
        "Title the document CREDIT NOTE (never reissue as a duplicate VAT INVOICE)",
        "Unique sequential credit note number separate from invoices (e.g. CN-1001)",
        "Original invoice number and original invoice issue date clearly referenced",
        "Credit note issue date and brief reason for refund or return",
        `Seller legal name, address, and ${includeXiPrefixNote ? "XI-prefixed" : sellerIsUk ? "UK" : "EU"} VAT registration number`,
        "Customer name and billing/shipping address",
        "Negative or clearly credited net, VAT per rate, and gross total matching the original VAT rate(s)",
      ]
    : [
        "Title the document VAT INVOICE",
        "Unique sequential invoice number with no unexplained gaps (e.g. INV-1001)",
        "Issue date and tax point / time of supply date (if different from issue date)",
        `Seller legal name, trading address, and ${includeXiPrefixNote ? "XI-prefixed" : sellerIsUk ? "UK" : "EU"} VAT registration number`,
        "Customer name and billing/shipping address",
        "Line item descriptions, quantities, unit net price (ex. VAT), and applied VAT % per item",
        "Discount allocation (if discounted) plus shipping net/VAT shown clearly",
      ];

  if (includeBuyerVatId) {
    checklist.push("Customer's valid EU/UK VAT ID printed prominently (verified via VIES where required)");
  }
  if (includeSellerEori) {
    checklist.push("Seller EORI number included for customs and cross-border clearance records");
  }
  checklist.push(
    isRefund
      ? "Per-rate VAT adjustment table showing credited net, VAT, and gross totals per rate"
      : "VAT breakdown summary showing total net, total VAT, and gross total per rate (0% / 5% / 20% or local EU rate)",
  );
  if (includeProofOfExport) {
    checklist.push("Separate archive record: courier tracking / proof of export or removal kept for audit");
  }
  if (sellerIsUk && currency !== "GBP" && chargesUkVat) {
    checklist.push("GBP (£) sterling equivalent of total VAT payable (HMRC VAT Notice 700, s.16.3)");
  }

  return {
    documentTitle: isRefund ? "CREDIT NOTE" : "VAT INVOICE",
    titleTone: isRefund ? "amber" : "emerald",
    treatmentLabel: finalTreatment,
    rateSummary,
    legalNotice: finalNotice,
    legalNoticeHint,
    secondaryNotice,
    currencyAlert,
    keyNotes,
    checklist,
    b2bRelevant,
  };
}

function CopyButton({ text, label = "Copy notice" }: { text: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current) clearTimeout(timerRef.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      timerRef.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      try {
        const el = document.createElement("textarea");
        el.value = text;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(el);
        setStatus(ok ? "copied" : "fallback");
      } catch {
        setStatus("fallback");
      }
      timerRef.current = setTimeout(() => setStatus("idle"), 2600);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="hm-btn hm-btn-secondary hm-btn-sm"
      aria-live="polite"
    >
      {status === "copied" ? (
        <>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8.5l3 3 7-7"
              stroke="#0f766e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Copied!</span>
        </>
      ) : status === "fallback" ? (
        <span>Select text above</span>
      ) : (
        <>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M3 11V3a1 1 0 0 1 1-1h8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export default function VatCheckerClient() {
  const [sellerLocation, setSellerLocation] = useState<SellerLocation>("GB");
  const [vatRegistered, setVatRegistered] = useState<VatRegistered>("yes");
  const [buyerLocation, setBuyerLocation] = useState<BuyerLocation>("EU");
  const [buyerHasVatId, setBuyerHasVatId] = useState<BuyerHasVatId>("no");
  const [currency, setCurrency] = useState<OrderCurrency>("EUR");
  const [scenario, setScenario] = useState<DocumentScenario>("order");

  const input: VatCheckInput = {
    sellerLocation,
    vatRegistered,
    buyerLocation,
    buyerHasVatId,
    currency,
    scenario,
  };

  const result = evaluateVatRule(input);

  function applyPreset(p: Preset) {
    setSellerLocation(p.input.sellerLocation);
    setVatRegistered(p.input.vatRegistered);
    setBuyerLocation(p.input.buyerLocation);
    setBuyerHasVatId(p.input.buyerHasVatId);
    setCurrency(p.input.currency);
    setScenario(p.input.scenario);
  }

  const badgeClass =
    result.titleTone === "emerald"
      ? "hm-badge hm-badge-emerald"
      : result.titleTone === "amber"
      ? "hm-badge hm-badge-amber"
      : "hm-badge hm-badge-slate";

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      {/* Quick scenario presets */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "8px",
        }}
        role="group"
        aria-label="Quick VAT scenarios"
      >
        <span className="hm-small" style={{ fontWeight: 700, marginRight: "4px" }}>
          Quick scenarios:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="hm-btn hm-btn-secondary hm-btn-sm"
            style={{ padding: "6px 12px", fontSize: "0.82rem", borderRadius: "999px" }}
            onClick={() => applyPreset(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="hm-split">
        {/* Left column: Inputs */}
        <section className="hm-card-lg" aria-label="Order and seller details" style={{ display: "grid", gap: "20px" }}>
          <div>
            <h2 className="hm-h3" style={{ marginBottom: "4px" }}>
              1. Enter your order scenario
            </h2>
            <p className="hm-small" style={{ margin: 0 }}>
              Runs instantly in your browser. Zero data is sent to any server.
            </p>
          </div>

          <div className="hm-field">
            <label htmlFor="seller-location" className="hm-label">
              Seller Location
            </label>
            <select
              id="seller-location"
              className="hm-select"
              value={sellerLocation}
              onChange={(e) => setSellerLocation(e.target.value as SellerLocation)}
            >
              <option value="GB">Great Britain (GB) — England, Scotland, Wales</option>
              <option value="XI">Northern Ireland (XI) — Windsor Framework</option>
              <option value="EU">EU Member State</option>
            </select>
          </div>

          <div className="hm-field">
            <span className="hm-label" id="vat-registered-label">
              Seller VAT Registered
            </span>
            <div className="hm-segmented" role="group" aria-labelledby="vat-registered-label">
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={vatRegistered === "yes"}
                onClick={() => setVatRegistered("yes")}
              >
                Yes
              </button>
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={vatRegistered === "no"}
                onClick={() => setVatRegistered("no")}
              >
                No
              </button>
            </div>
          </div>

          <div className="hm-field">
            <label htmlFor="buyer-location" className="hm-label">
              Buyer Location
            </label>
            <select
              id="buyer-location"
              className="hm-select"
              value={buyerLocation}
              onChange={(e) => setBuyerLocation(e.target.value as BuyerLocation)}
            >
              <option value="UK">United Kingdom</option>
              <option value="EU">EU Member State</option>
              <option value="ROW">Rest of World</option>
            </select>
          </div>

          {result.b2bRelevant ? (
            <div className="hm-field">
              <span className="hm-label" id="buyer-vat-id-label">
                Buyer Provided Valid EU VAT ID
              </span>
              <div className="hm-segmented" role="group" aria-labelledby="buyer-vat-id-label">
                <button
                  type="button"
                  className="hm-segmented-btn"
                  aria-pressed={buyerHasVatId === "yes"}
                  onClick={() => setBuyerHasVatId("yes")}
                >
                  Yes (B2B)
                </button>
                <button
                  type="button"
                  className="hm-segmented-btn"
                  aria-pressed={buyerHasVatId === "no"}
                  onClick={() => setBuyerHasVatId("no")}
                >
                  No (Consumer / B2C)
                </button>
              </div>
              <span className="hm-small">
                {sellerLocation === "GB"
                  ? "For GB → EU physical goods, both B2B and B2C are zero-rated exports post-Brexit. Choose Yes (B2B) to include buyer VAT ID & B2B service notes."
                  : "Verify EU VAT IDs via the official EU VIES portal before issuing a zero-rated Reverse Charge invoice."}
              </span>
            </div>
          ) : (
            <div className="hm-card-muted" style={{ padding: "12px 14px" }}>
              <p className="hm-small" style={{ margin: 0 }}>
                <strong>Buyer EU VAT ID:</strong>{" "}
                {vatRegistered === "no"
                  ? "Not applicable while the seller is not VAT registered."
                  : "Only relevant for cross-border EU/UK B2B scenarios."}
              </p>
            </div>
          )}

          <div className="hm-field">
            <label htmlFor="order-currency" className="hm-label">
              Order Currency
            </label>
            <select
              id="order-currency"
              className="hm-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as OrderCurrency)}
            >
              <option value="GBP">GBP (£)</option>
              <option value="EUR">EUR (€)</option>
              <option value="OTHER">USD ($) / Other</option>
            </select>
          </div>

          <div className="hm-field">
            <span className="hm-label" id="document-scenario-label">
              Document Scenario
            </span>
            <div className="hm-segmented" role="group" aria-labelledby="document-scenario-label">
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={scenario === "order"}
                onClick={() => setScenario("order")}
              >
                Standard Order
              </button>
              <button
                type="button"
                className="hm-segmented-btn"
                aria-pressed={scenario === "refund"}
                onClick={() => setScenario("refund")}
              >
                Partial or Full Refund
              </button>
            </div>
          </div>
        </section>

        {/* Right column: Instant Live Output */}
        <section
          className="hm-result-panel"
          aria-live="polite"
          aria-label="Recommended VAT invoice rules"
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
            <span className="hm-small" style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              2. Required document
            </span>
            <span className={badgeClass}>{result.documentTitle}</span>
          </div>

          <div style={{ borderBottom: "1px solid var(--hm-border-subtle)", paddingBottom: "16px" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 2.6vw, 1.9rem)",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                margin: "0 0 6px",
                color: "var(--hm-ink)",
              }}
            >
              {result.documentTitle}
            </h2>
            <p style={{ margin: "0 0 6px", fontWeight: 700, color: "var(--hm-accent)", fontSize: "1rem" }}>
              {result.treatmentLabel}
            </p>
            <p className="hm-small" style={{ margin: 0 }}>
              <strong>Typical tax rate:</strong> {result.rateSummary}
            </p>
          </div>

          {/* Copyable Legal Notice */}
          <div style={{ display: "grid", gap: "10px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span className="hm-label">Recommended legal notice to print on PDF</span>
              <CopyButton text={result.legalNotice} label="Copy notice" />
            </div>
            <div className="hm-code-box" role="region" aria-label="Recommended legal notice text">
              {result.legalNotice}
            </div>
            {result.legalNoticeHint && (
              <p className="hm-small" style={{ margin: 0 }}>
                {result.legalNoticeHint}
              </p>
            )}
          </div>

          {result.secondaryNotice && (
            <div style={{ display: "grid", gap: "8px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                <span className="hm-small" style={{ fontWeight: 700, color: "var(--hm-ink)" }}>
                  {result.secondaryNotice.label}
                </span>
                <CopyButton text={result.secondaryNotice.text} label="Copy alt notice" />
              </div>
              <div className="hm-code-box" style={{ fontSize: "0.84rem" }}>
                {result.secondaryNotice.text}
              </div>
            </div>
          )}

          {/* Foreign currency alert */}
          {result.currencyAlert && (
            <div
              className={
                result.currencyAlert.tone === "amber"
                  ? "hm-alert hm-alert-amber"
                  : "hm-alert hm-alert-emerald"
              }
              style={{ padding: "14px 16px" }}
            >
              <strong style={{ display: "block", marginBottom: "4px" }}>
                {result.currencyAlert.heading}
              </strong>
              <span>{result.currencyAlert.body}</span>
            </div>
          )}

          {/* Mandatory invoice fields checklist */}
          <div style={{ display: "grid", gap: "10px" }}>
            <h3 className="hm-h3" style={{ fontSize: "1rem", margin: 0 }}>
              Mandatory {result.documentTitle === "CREDIT NOTE" ? "credit note" : "invoice"} checklist
            </h3>
            <ul className="hm-checklist">
              {result.checklist.map((item) => (
                <li key={item}>
                  <span className="hm-check-icon" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Practical compliance nuances */}
          {result.keyNotes.length > 0 && (
            <div className="hm-card-muted" style={{ padding: "14px 16px", display: "grid", gap: "8px" }}>
              <strong style={{ fontSize: "0.88rem", color: "var(--hm-ink)" }}>
                Watch out for
              </strong>
              <ul className="hm-list" style={{ fontSize: "0.88rem", gap: "6px" }}>
                {result.keyNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Automation CTA */}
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
                Automate these notices on every Shopify order
              </strong>
              <span className="hm-small" style={{ color: "#134e4a" }}>
                {APP_NAME} applies UK HMRC, GB → EU export, NI (XI) &amp; EU B2B Reverse Charge wording,
                foreign-currency GBP callouts, and sequential Credit Notes automatically for{" "}
                <strong>
                  ${PRICING.monthlyUsd} USD/mo
                </strong>{" "}
                flat or{" "}
                <strong>
                  ${PRICING.annualUsd}/yr
                </strong>{" "}
                ({PRICING.trialDays}-day free trial, unlimited orders).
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
              <Link href="/flatrate-vat-invoices" className="hm-btn hm-btn-secondary hm-btn-sm">
                See sample PDFs
              </Link>
            </div>
          </div>

          {/* Honest disclaimer */}
          <p className="hm-small" style={{ margin: 0, fontSize: "0.8rem" }}>
            <strong>Disclaimer:</strong> This checker provides an educational rule summary for
            common UK &amp; EU Shopify e-commerce orders and does not constitute formal tax or legal
            advice. Always confirm edge cases (such as IOSS, OSS, £135 UK import consignments, or
            digital services) with your accountant, HMRC, or your local EU tax authority.
          </p>
        </section>
      </div>
    </div>
  );
}
