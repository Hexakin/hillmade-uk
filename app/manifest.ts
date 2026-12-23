import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hillmade · Flat-Rate Shopify Apps",
    short_name: "Hillmade",
    description:
      "Flat-rate, privacy-first Shopify apps built in the UK. Home of FlatRate VAT Invoices.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0f766e",
    icons: [
      {
        src: "/images/flatrate-vat-invoices/app-icon-1200.png",
        sizes: "1200x1200",
        type: "image/png",
      },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
