import Link from "next/link";
import {
  APP_STORE_IS_LIVE,
  NAV_CTA_LABEL,
  NAV_LINKS,
  PRIMARY_CTA_LABEL,
  SHOPIFY_APP_URL,
  STUDIO_NAME,
} from "@/lib/shopify-data";

export function SiteNav() {
  return (
    <header className="hm-nav">
      <a href="#main" className="hm-skip-link">
        Skip to content
      </a>
      <div className="hm-container hm-nav-inner">
        <Link href="/" className="hm-brand" aria-label={`${STUDIO_NAME} home`}>
          <span className="hm-brand-mark" aria-hidden="true">
            H
          </span>
          <span>{STUDIO_NAME}</span>
          <span className="hm-brand-sub">· Shopify Apps</span>
        </Link>

        <nav className="hm-nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="hm-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hm-nav-actions">
          <a
            href={SHOPIFY_APP_URL}
            className="hm-btn hm-btn-primary hm-btn-sm"
            {...(APP_STORE_IS_LIVE ? { rel: "noopener noreferrer" } : {})}
          >
            {NAV_CTA_LABEL}
          </a>

          <details className="hm-mobile-menu">
            <summary className="hm-mobile-toggle" aria-label="Toggle navigation menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </summary>
            <nav className="hm-mobile-drawer" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
              <a
                href={SHOPIFY_APP_URL}
                {...(APP_STORE_IS_LIVE ? { rel: "noopener noreferrer" } : {})}
              >
                {PRIMARY_CTA_LABEL}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
