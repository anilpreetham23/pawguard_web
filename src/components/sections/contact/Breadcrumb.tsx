import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export default function Breadcrumb({ items, dark }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="inline-flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight
                  className={cnChevron(dark)}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={cnCurrent(dark)}
                >
                  {index === 0 && <Home className="mr-1.5 size-3.5" aria-hidden="true" />}
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cnLink(dark)}
                >
                  {index === 0 && <Home className="mr-1.5 size-3.5" aria-hidden="true" />}
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function cnChevron(dark?: boolean) {
  return dark
    ? "size-3.5 shrink-0 text-white/40"
    : "size-3.5 shrink-0 text-muted-foreground/60";
}

function cnCurrent(dark?: boolean) {
  return dark
    ? "inline-flex items-center font-medium text-white"
    : "inline-flex items-center font-medium text-foreground";
}

function cnLink(dark?: boolean) {
  return dark
    ? "inline-flex items-center text-white/60 transition-colors hover:text-white"
    : "inline-flex items-center text-muted-foreground transition-colors hover:text-foreground";
}
