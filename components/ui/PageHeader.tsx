import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  backHref: string;
  right?: ReactNode;
}

export function PageHeader({ title, backHref, right }: PageHeaderProps) {
  return (
    <div className="relative mb-7 flex h-11 items-center justify-center">
      <Link
        href={backHref}
        aria-label="返回"
        className="layer-card absolute left-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/25 text-ink transition-colors hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path
            d="M15 5l-7 7 7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
      <h1 className="text-lg font-semibold tracking-tight text-ink">{title}</h1>
      {right && <div className="absolute right-0 flex items-center">{right}</div>}
    </div>
  );
}
