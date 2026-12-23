import Link from "next/link";
import {
  CONTACT_EMAIL,
  FOOTER_COLUMNS,
  STUDIO_NAME,
  STUDIO_TAGLINE,
} from "@/lib/shopify-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="hm-footer">
      <div className="hm-container">
        <div className="hm-footer-grid">
          <div>
            <Link href="/" className="hm-footer-brand">
              <span className="hm-brand-mark" aria-hidden="true">
                H
              </span>
              <span>{STUDIO_NAME}</span>
            </Link>
            <p className="hm-small" style={{ color: "#cbd5e1", maxWidth: "30ch", margin: 0 }}>
              {STUDIO_TAGLINE}. Predictable pricing, unlimited orders, and zero customer PII stored at rest.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="hm-footer-col">
              <h3>{col.heading}</h3>
              <ul>
                {col.links.map((item) => (
                  <li key={item.href}>
                    {"external" in item && item.external ? (
                      <a href={item.href} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href}>{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hm-footer-bottom">
          <span>© {year} {STUDIO_NAME}. Built in the United Kingdom.</span>
          <span>
            Support: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
