import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { Fragment } from "react";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: Props) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-6 pt-28 pb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 rounded-lg px-1.5 py-0.5 transition-colors hover:text-slate-900"
            aria-label="Home"
          >
            <Home className="size-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>
        </li>
        {items.map((item, i) => (
          <Fragment key={`${item.label}-${i}`}>
            <li aria-hidden>
              <ChevronRight className="size-3.5 text-slate-300" />
            </li>
            <li>
              {item.to && i < items.length - 1 ? (
                <Link
                  to={item.to}
                  className="rounded-lg px-1.5 py-0.5 font-medium transition-colors hover:text-slate-900"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="px-1.5 py-0.5 font-semibold text-slate-900" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
