import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="hm-breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            {idx > 0 && (
              <span className="hm-breadcrumb-sep" aria-hidden="true">
                /
              </span>
            )}
            {isLast || !item.href ? (
              <span aria-current={isLast ? "page" : undefined} style={{ color: isLast ? "var(--hm-ink)" : undefined, fontWeight: isLast ? 600 : 400 }}>
                {item.label}
              </span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
