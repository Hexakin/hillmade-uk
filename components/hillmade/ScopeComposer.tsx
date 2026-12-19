"use client";

import { useMemo, useState } from "react";

type Plan = {
  id: string;
  shortName: string;
  fullName: string;
  price: number;
  unit: string;
  deposit: string;
  businessDays: number;
  turnaroundLabel: string;
  summary: string;
  includes: string[];
  ctaLabel: string;
};

const plans: Plan[] = [
  {
    id: "audit",
    shortName: "Onboarding Audit",
    fullName: "First-10-Minutes Onboarding Audit",
    price: 195,
    unit: "flat fee",
    deposit: "£97.50 deposit · £97.50 on delivery",
    businessDays: 3,
    turnaroundLabel: "Delivered in 2 to 3 business days",
    summary:
      "I sign up as a genuine first-time non-technical user, walk straight toward your core result, and document every stall point, confusing label, and dead end in plain English.",
    includes: [
      "Real new-user walkthrough from signup to first result",
      "Timestamped friction and bug log",
      "Annotated screenshots of every drop-off moment",
      "Ranked top five quick fixes ready for your product team",
    ],
    ctaLabel: "Commission the £195 audit",
  },
  {
    id: "silent",
    shortName: "Silent Help Film",
    fullName: "Silent Help-Centre Film",
    price: 295,
    unit: "flat fee",
    deposit: "£147.50 deposit · £147.50 on delivery",
    businessDays: 5,
    turnaroundLabel: "Delivered in 5 business days",
    summary:
      "Built for muted help centres, Intercom articles, Zendesk replies, and in-app tooltips. Clear step headings and crisp framing carry every move with the sound off.",
    includes: [
      "One tested workflow in 45 to 60 seconds",
      "1080p landscape master plus 9:16 vertical crop",
      "SRT captions and suggested support-reply wording",
      "One focused revision round after you review the cut",
    ],
    ctaLabel: "Commission the £295 silent film",
  },
  {
    id: "narrated",
    shortName: "4K Narrated Pro",
    fullName: "Narrated 4K Pro Help Film",
    price: 450,
    unit: "flat fee",
    deposit: "£225 deposit · £225 on delivery",
    businessDays: 5,
    turnaroundLabel: "Delivered in 5 business days",
    summary:
      "The complete studio release. Razor-sharp 3840×2160 4K master with calm British narration synced precisely to each click, plus a fast-loading 1080p copy for the web.",
    includes: [
      "Full 3840×2160 4K master in 45 to 60 seconds",
      "Calm British voice narration synced to every beat",
      "Fast 1080p web preview plus SRT captions",
      "One revision round and clear docs licensing",
    ],
    ctaLabel: "Commission the £450 4K film",
  },
  {
    id: "retainer",
    shortName: "Monthly Retainer",
    fullName: "UI-Update Video Retainer",
    price: 750,
    unit: "per month",
    deposit: "Billed monthly · cancel anytime",
    businessDays: 5,
    turnaroundLabel: "Priority 5-day turnaround per film",
    summary:
      "Keep your docs ahead of shipping velocity. Two fresh help-centre films every month plus quarterly re-cuts whenever menus, labels, or buttons move.",
    includes: [
      "Two new 45 to 60 second help films every month",
      "Quarterly re-cuts when your interface changes",
      "Priority five-day async delivery per film",
      "One direct email thread with zero standing calls",
    ],
    ctaLabel: "Start the £750 retainer",
  },
];

function formatFutureBusinessDate(daysToAdd: number): string {
  const date = new Date();
  let added = 0;
  while (added < daysToAdd) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export function ScopeComposer() {
  const [selectedId, setSelectedId] = useState("narrated");
  const [stuckUrl, setStuckUrl] = useState("");

  const active = useMemo(
    () => plans.find((plan) => plan.id === selectedId) ?? plans[2],
    [selectedId],
  );

  const etaDate = useMemo(
    () => formatFutureBusinessDate(active.businessDays),
    [active.businessDays],
  );

  const mailtoHref = useMemo(() => {
    const subject = `${active.fullName} (£${active.price})`;
    const cleanUrl = stuckUrl.trim();
    const lines = [
      `Hi Jonathan,`,
      ``,
      `I'd like to scope the ${active.fullName} (£${active.price} ${active.unit}).`,
      cleanUrl ? `Stuck page or signup link: ${cleanUrl}` : `Stuck page or signup link: `,
      ``,
      `Please reply with written scope and the exact delivery date.`,
    ];
    return `mailto:hillymakes@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [active, stuckUrl]);

  return (
    <div className="hm-pricing-layout">
      <div className="hm-plan-list" role="tablist" aria-label="Choose a flat-fee service">
        {plans.map((plan) => {
          const isSelected = plan.id === active.id;
          return (
            <button
              key={plan.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={isSelected ? "hm-plan-tab is-active" : "hm-plan-tab"}
              onClick={() => setSelectedId(plan.id)}
              onFocus={() => setSelectedId(plan.id)}
            >
              <span className="hm-plan-dot" aria-hidden="true" />
              <span>{plan.shortName}</span>
            </button>
          );
        })}
      </div>

      <div className="hm-plan-stage" role="tabpanel" aria-live="polite" key={active.id}>
        <div className="hm-plan-price-row">
          <p className="hm-plan-figure">£{active.price}</p>
          <p className="hm-plan-unit">{active.unit}</p>
        </div>

        <p className="hm-plan-summary">{active.summary}</p>

        <ul className="hm-plan-includes">
          {active.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="hm-plan-schedule">
          <p>{active.turnaroundLabel}</p>
          <p>
            Booked today, first cut lands around <strong>{etaDate}</strong> · {active.deposit}
          </p>
        </div>

        <div className="hm-plan-input-wrap" data-ui>
          <label htmlFor="hm-stuck-url" className="hm-plan-label">
            Optional: paste the stuck help page or signup URL
          </label>
          <input
            id="hm-stuck-url"
            type="url"
            inputMode="url"
            spellCheck={false}
            autoCapitalize="none"
            autoCorrect="off"
            value={stuckUrl}
            onChange={(e) => setStuckUrl(e.target.value)}
            placeholder="https://yourproduct.com/docs/getting-started"
            className="hm-plan-input"
          />
        </div>

        <a className="hm-btn hm-btn-accent hm-plan-cta" href={mailtoHref}>
          {active.ctaLabel}
        </a>
      </div>
    </div>
  );
}
