import type { Metadata } from "next";

export const SHOPIFY_SITE_URL = "https://hillmade.uk";
export const STUDIO_NAME = "Hillmade";
export const STUDIO_TAGLINE = "Flat-rate Shopify apps built in the UK";
export const APP_NAME = "FlatRate VAT Invoices";
export const APP_HANDLE = "flatrate-vat-invoices";
export const APP_STORE_IS_LIVE = false;
export const SHOPIFY_APP_LISTING_URL = `https://apps.shopify.com/${APP_HANDLE}`;
export const SHOPIFY_APP_URL = APP_STORE_IS_LIVE
  ? SHOPIFY_APP_LISTING_URL
  : "/flatrate-vat-invoices#samples";
export const PRIMARY_CTA_LABEL = APP_STORE_IS_LIVE
  ? "Install on Shopify App Store"
  : "View Sample PDFs & Early Access";
export const NAV_CTA_LABEL = APP_STORE_IS_LIVE ? "Install App" : "Sample PDFs";
export const APP_DOMAIN_URL = "https://invoices.hillmade.uk";
export const APP_SUPPORT_URL = `${APP_DOMAIN_URL}/support`;
export const APP_PRIVACY_URL = `${APP_DOMAIN_URL}/privacy`;
export const CONTACT_EMAIL = "jonathan.hill@hillmade.uk";
export const FOUNDER_NAME = "Jonathan Hill";
export const SUNSET_DATE = "January 6, 2027";

export const PRICING = {
  planName: "FlatRate Unlimited",
  monthlyUsd: 9,
  annualUsd: 89,
  trialDays: 14,
  currency: "USD",
  annualSavingsLabel: "2 months free",
  billingNote: "Billed via Shopify Managed Pricing. Unlimited orders. Zero automatic order-tier upgrades.",
  features: [
    "Unlimited orders and unlimited VAT PDF invoices",
    "Zero automatic volume or order-tier upgrades",
    "3 zero-code templates (Modern, Classic HMRC, Bold)",
    "UK HMRC multi-rate VAT, GB export & EU B2B Reverse Charge notices",
    "Sequential Credit Notes (CN-1001) for partial or full refunds",
    "6 EU languages with bundled Noto Sans Unicode TTF fonts",
    "Custom branding, logo upload, A4 & US Letter paper sizes",
    "Packing slips, Bulk ZIP export, Excel-safe VAT Summary CSV & signed email links",
  ],
} as const;

export const HONEST_V1_LIMITS = [
  "No direct SMTP email sending with PDF file attachments in v1.0 — customers download PDFs via a signed link placed in your Shopify order confirmation email.",
  "No Peppol, ZUGFeRD, Factur-X, or government e-invoicing network submission in v1.0.",
  "No live accounting software sync (Xero, QuickBooks, FreeAgent) — export clean VAT Summary CSV files for easy import.",
] as const;

export const APP_IMAGES = {
  icon: {
    src: "/images/flatrate-vat-invoices/app-icon-1200.png",
    alt: "FlatRate VAT Invoices app icon",
    width: 1200,
    height: 1200,
  },
  feature: {
    src: "/images/flatrate-vat-invoices/app-store-feature-1600x900.png",
    alt: "FlatRate VAT Invoices showing real UK HMRC and EU VAT PDF invoice samples, credit notes, and flat $9 monthly pricing",
    width: 1600,
    height: 900,
  },
  screenshotUkVat: {
    src: "/images/flatrate-vat-invoices/app-store-screenshot-1-uk-vat.png",
    alt: "Multi-rate UK VAT invoice PDF with clean tax breakdown table",
    caption: "Multi-rate UK HMRC VAT breakdown",
    detail: "Automatic 0%, 5%, and 20% VAT summary table, seller VAT number, sequential invoice numbering, and crisp A4 layout.",
    width: 1600,
    height: 900,
  },
  screenshotEuUnicode: {
    src: "/images/flatrate-vat-invoices/app-store-screenshot-2-eu-unicode.png",
    alt: "German EU invoice PDF with Polish diacritics and VAT summary",
    caption: "EU languages & Unicode fonts",
    detail: "German labels paired with Polish diacritics rendered cleanly via bundled Noto Sans TTF fonts and clean multi-rate VAT totals.",
    width: 1600,
    height: 900,
  },
  screenshotCreditNote: {
    src: "/images/flatrate-vat-invoices/app-store-screenshot-3-credit-note.png",
    alt: "Sequential credit note PDF referencing original invoice number",
    caption: "Sequential Credit Notes for refunds",
    detail: "Atomic CN-1001 numbering referencing the original invoice number for full or partial Shopify refunds.",
    width: 1600,
    height: 900,
  },
} as const;

export const SAMPLE_SCREENSHOTS = [
  APP_IMAGES.screenshotUkVat,
  APP_IMAGES.screenshotEuUnicode,
  APP_IMAGES.screenshotCreditNote,
] as const;

export const CORE_FEATURES = [
  {
    title: "Flat pricing, unlimited orders",
    description:
      "One $9 USD/month or $89 USD/year plan covers unlimited orders with zero surprise upgrades when your store hits a busy season.",
  },
  {
    title: "UK HMRC & EU VAT logic",
    description:
      "Multi-rate VAT breakdowns, post-Brexit GB-to-EU zero-rated export notices, intra-EU and NI (XI) B2B Reverse Charge notices, and foreign-currency GBP VAT equivalents.",
  },
  {
    title: "Zero-code invoice designer",
    description:
      "Pick Modern, Classic HMRC, or Bold, upload your logo, set brand accent colors with automatic WCAG contrast checks, and preview real PDFs before saving.",
  },
  {
    title: "Credit notes & packing slips",
    description:
      "Generate atomic sequential credit notes (CN-1001) referencing the original invoice for refunds, plus clean dispatch packing slips.",
  },
  {
    title: "6 EU languages & Unicode fonts",
    description:
      "English, German, French, Spanish, Italian, and Dutch with custom JSON label overrides and bundled Noto Sans fonts for Polish, Czech, Greek, Turkish, Nordic, and Cyrillic names.",
  },
  {
    title: "Zero customer PII stored at rest",
    description:
      "Buyer names and addresses are read live from Shopify in memory solely to render PDFs and discarded immediately. No customer emails or phone numbers are queried.",
  },
] as const;

export const NAV_LINKS = [
  { label: "App", href: "/flatrate-vat-invoices" },
  { label: "VAT Checker", href: "/tools/vat-invoice-checker" },
  { label: "Migration Guide", href: "/guides/shopify-legacy-order-printer-migration" },
  { label: "Compare", href: "/compare/order-printer-pro-alternative" },
  { label: "Support", href: "/support" },
] as const;

export const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "FlatRate VAT Invoices", href: "/flatrate-vat-invoices" },
      { label: "Free VAT Rule Checker", href: "/tools/vat-invoice-checker" },
      { label: "Cost Calculator", href: "/tools/shopify-invoice-app-cost-calculator" },
      { label: "For Accountants", href: "/for-accountants" },
      { label: "Support & FAQ", href: "/support" },
      {
        label: APP_STORE_IS_LIVE ? "Install on Shopify" : "Sample PDFs & Early Access",
        href: SHOPIFY_APP_URL,
        external: APP_STORE_IS_LIVE,
      },
    ],
  },
  {
    heading: "Guides",
    links: [
      { label: "Legacy Order Printer Sunset", href: "/guides/shopify-legacy-order-printer-migration" },
      { label: "UK & EU VAT Requirements", href: "/guides/shopify-uk-eu-vat-invoice-requirements" },
      { label: "Credit Notes & Refunds", href: "/guides/shopify-credit-notes-refunds-uk-eu" },
      { label: "Bulk Downloads & VAT CSV", href: "/guides/shopify-bulk-download-vat-invoices" },
      { label: "EU B2B Reverse Charge", href: "/guides/shopify-b2b-eu-reverse-charge-invoices" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { label: "vs Order Printer Pro", href: "/compare/order-printer-pro-alternative" },
      { label: "vs Sufio", href: "/compare/sufio-alternative" },
      { label: "vs Shopify Native VAT", href: "/compare/shopify-native-vat-invoices" },
      { label: "vs Vify", href: "/compare/vify-alternative" },
      { label: "vs Fordeer", href: "/compare/fordeer-alternative" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Hillmade", href: "/about" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Email Support", href: `mailto:${CONTACT_EMAIL}`, external: true },
    ],
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "How much does FlatRate VAT Invoices cost?",
    answer:
      "FlatRate VAT Invoices costs a flat $9 USD per month or $89 USD per year (two months free), billed through Shopify Managed Pricing with a 14-day free trial. Every plan includes unlimited orders with zero automatic volume tier upgrades.",
  },
  {
    question: "Do I need to know Liquid or HTML to replace Shopify's legacy Order Printer?",
    answer:
      "No. FlatRate VAT Invoices includes three ready-made templates (Modern, Classic HMRC, and Bold) with a point-and-click designer and live PDF preview. You do not need to rewrite or maintain Liquid templates.",
  },
  {
    question: "Does it store customer names, addresses, or emails on external servers?",
    answer:
      "No. FlatRate VAT Invoices stores zero customer PII at rest. Buyer names and billing/shipping addresses are read live from Shopify strictly in memory to render each PDF and discarded immediately. Customer email and phone fields are never queried.",
  },
  {
    question: "How do customers receive their VAT invoice PDFs?",
    answer:
      "Customers download their PDF invoices through a signed, HMAC-verified link powered by Shopify App Proxy that you paste once into your Shopify order confirmation email template. In v1.0, the app does not send direct SMTP emails with PDF file attachments.",
  },
  {
    question: "Does FlatRate VAT Invoices support Peppol or ZUGFeRD e-invoicing?",
    answer:
      "Not in v1.0. FlatRate VAT Invoices focuses on compliant UK HMRC and EU VAT PDF invoices, credit notes, packing slips, bulk ZIP archives, and VAT summary CSV exports.",
  },
];

export const SHOPIFY_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/flatrate-vat-invoices", priority: 0.95, changeFrequency: "weekly" as const },
  { path: "/tools/vat-invoice-checker", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/tools/shopify-invoice-app-cost-calculator", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/for-accountants", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/guides/shopify-legacy-order-printer-migration", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/guides/shopify-uk-eu-vat-invoice-requirements", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/guides/shopify-credit-notes-refunds-uk-eu", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/guides/shopify-bulk-download-vat-invoices", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/guides/shopify-b2b-eu-reverse-charge-invoices", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/compare/order-printer-pro-alternative", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/compare/sufio-alternative", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/compare/shopify-native-vat-invoices", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/compare/vify-alternative", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/compare/fordeer-alternative", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/support", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
] as const;

export function shopifyUrl(pathname: string): string {
  return new URL(pathname, SHOPIFY_SITE_URL).href;
}

export function shopifyPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}): Metadata {
  const canonical = shopifyUrl(options.path);
  const ogImage = shopifyUrl(options.image ?? APP_IMAGES.feature.src);
  return {
    title: options.title,
    description: options.description,
    robots: { index: true, follow: true },
    alternates: { canonical },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonical,
      siteName: `${STUDIO_NAME} · Flat-Rate Shopify Apps`,
      locale: "en_GB",
      type: options.type ?? "website",
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: options.title,
        },
      ],
      ...(options.type === "article"
        ? {
            publishedTime: options.publishedTime,
            modifiedTime: options.modifiedTime,
            authors: [FOUNDER_NAME],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: [ogImage],
    },
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SHOPIFY_SITE_URL}/#organization`,
    name: STUDIO_NAME,
    url: SHOPIFY_SITE_URL,
    email: CONTACT_EMAIL,
    logo: shopifyUrl(APP_IMAGES.icon.src),
    founder: {
      "@type": "Person",
      name: FOUNDER_NAME,
      url: shopifyUrl("/about"),
    },
    description:
      "Hillmade is a UK independent software studio building flat-rate, privacy-first Shopify apps with unlimited orders and zero automatic tier upgrades.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "GB",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      url: shopifyUrl("/support"),
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SHOPIFY_SITE_URL}/#website`,
    url: SHOPIFY_SITE_URL,
    name: `${STUDIO_NAME} · Flat-Rate Shopify Apps`,
    description:
      "Flat-rate Shopify apps built in the UK. Home of FlatRate VAT Invoices ($9 USD/month or $89 USD/year, unlimited orders, zero customer PII stored at rest).",
    inLanguage: "en-GB",
    publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
  };
}

export function softwareAppSchema() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SHOPIFY_SITE_URL}/#flatrate-vat-invoices`,
    name: APP_NAME,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Invoicing & VAT Compliance",
    operatingSystem: "Web (Shopify Admin Embedded App)",
    url: shopifyUrl("/flatrate-vat-invoices"),
    installUrl: APP_STORE_IS_LIVE ? SHOPIFY_APP_LISTING_URL : shopifyUrl("/flatrate-vat-invoices#samples"),
    image: shopifyUrl(APP_IMAGES.feature.src),
    screenshot: SAMPLE_SCREENSHOTS.map((shot) => shopifyUrl(shot.src)),
    description:
      "Generate compliant UK HMRC and EU VAT PDF invoices, sequential credit notes, packing slips, bulk ZIP archives, and VAT summary CSV exports on Shopify with zero coding and unlimited orders.",
    publisher: { "@id": `${SHOPIFY_SITE_URL}/#organization` },
    featureList: PRICING.features,
    inLanguage: ["en", "de", "fr", "es", "it", "nl"],
    offers: [
      {
        "@type": "Offer",
        name: `${PRICING.planName} (Monthly)`,
        price: "9.00",
        priceCurrency: "USD",
        description: "Unlimited orders, 14-day free trial, zero automatic tier upgrades.",
        url: APP_STORE_IS_LIVE ? SHOPIFY_APP_LISTING_URL : shopifyUrl("/flatrate-vat-invoices#samples"),
      },
      {
        "@type": "Offer",
        name: `${PRICING.planName} (Annual)`,
        price: "89.00",
        priceCurrency: "USD",
        description: "Unlimited orders billed annually (2 months free), 14-day free trial.",
        url: APP_STORE_IS_LIVE ? SHOPIFY_APP_LISTING_URL : shopifyUrl("/flatrate-vat-invoices#samples"),
      },
    ],
  };
}

export function faqSchema(items: readonly FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: shopifyUrl(item.path),
    })),
  };
}

export function buildJsonLdGraph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
