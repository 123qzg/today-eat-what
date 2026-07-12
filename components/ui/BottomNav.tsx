"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Tab {
  href: string;
  label: string;
  icon: (active: boolean) => React.ReactNode;
}

function HomeIcon(active: boolean) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M4 11.5 12 4l8 7.5M6 10v9h12v-9"
        stroke={active ? "var(--color-brand)" : "var(--color-ink-faint)"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {active && <path d="M10 19v-5h4v5" stroke="var(--color-brand)" strokeWidth="1.8" strokeLinejoin="round" />}
    </svg>
  );
}

function BookIcon(active: boolean) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <path
        d="M4 5.5c2-1 5-1 8 .5 3-1.5 6-1.5 8-.5v13c-2-1-5-1-8 .5-3-1.5-6-1.5-8-.5v-13Z"
        stroke={active ? "var(--color-brand)" : "var(--color-ink-faint)"}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 6v13"
        stroke={active ? "var(--color-brand)" : "var(--color-ink-faint)"}
        strokeWidth="1.8"
      />
    </svg>
  );
}

function UserIcon(active: boolean) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
      <circle
        cx="12"
        cy="8.2"
        r="3.4"
        stroke={active ? "var(--color-brand)" : "var(--color-ink-faint)"}
        strokeWidth="1.8"
      />
      <path
        d="M4.8 19.5c1.4-3.4 4.2-5 7.2-5s5.8 1.6 7.2 5"
        stroke={active ? "var(--color-brand)" : "var(--color-ink-faint)"}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const TABS: Tab[] = [
  { href: "/", label: "首页", icon: HomeIcon },
  { href: "/diet/library", label: "菜谱库", icon: BookIcon },
  { href: "/inventory", label: "我的", icon: UserIcon },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-2">
      <div className="layer-card flex w-full max-w-2xl items-center justify-around rounded-[22px] border border-white/25 p-2">
        {TABS.map((tab) => {
          const active = isActive(tab.href, pathname);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 transition-colors ${active ? "glass-subtle" : ""}`}
            >
              {tab.icon(active)}
              <span className={`text-[11px] font-medium ${active ? "text-brand" : "text-ink-faint"}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
