"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { INGREDIENT_CATEGORIES } from "@/lib/constants";
import { useInventory } from "@/hooks/useInventory";

function BowlIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
      <path d="M7 20a13 13 0 0026 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 20h30" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 20c0-3.2 1-5.4 2-6.8M23 20c1-4.2 3.2-6.4 5.6-8.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function NotebookIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
      <rect x="10" y="8" width="20" height="25" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M16 7v-1a4 4 0 0 1 8 0v1" stroke="currentColor" strokeWidth="1.7" />
      <path d="M15 16h10M15 20.5h10M15 25h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      <path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const { ingredients, isLoaded } = useInventory();

  return (
    <div className="min-h-screen overflow-hidden px-4 pb-7 pt-8 sm:px-6 sm:pt-11">
      <div className="mx-auto max-w-2xl">
        <header className="mb-5 flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">Daily meal planner</p>
            <p className="mt-1 text-sm text-ink-faint">让每一餐的选择更清晰</p>
          </div>
          <div className="glass-chip rounded-lg border px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-ink-soft">
            TODAY
          </div>
        </header>

        <Card className="surface-grid relative min-h-[220px] overflow-hidden p-5 sm:min-h-[232px] sm:p-7">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold-soft/55" />
          <div className="glass-subtle absolute right-5 top-5 h-16 w-16 rounded-[18px] border" />
          <div className="relative z-10 max-w-[78%] sm:max-w-[64%]">
            <div className="glass-chip inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Your kitchen
            </div>
            <h1 className="mt-4 text-[34px] font-bold leading-[1.08] tracking-[-0.06em] text-ink sm:text-[43px]">今天吃什么</h1>
            <p className="mt-3 text-sm font-medium leading-6 text-ink-soft sm:text-base">
              记录库存，快速规划今天做什么饭。做你的饮食健康助手。
            </p>
          </div>
        </Card>

        <main className="relative z-10 mt-5 flex flex-col gap-5 px-1 pb-8 sm:px-3">
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/cook"
              className="layer-card group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl border border-white/25 p-4 transition-all hover:-translate-y-1 hover:border-white/40"
            >
              <div className="flex items-start justify-between">
                <span className="glass-subtle flex h-11 w-11 items-center justify-center rounded-xl text-gold">
                  <BowlIcon />
                </span>
                <span className="glass-chip flex h-7 w-7 items-center justify-center rounded-lg border text-ink-soft transition-colors group-hover:bg-white/10">
                  <ArrowUpRightIcon />
                </span>
              </div>
              <div>
                <div className="text-base font-semibold tracking-tight text-ink">开始点餐</div>
                <div className="mt-1 text-xs text-ink-soft">生成适合今天的一餐</div>
              </div>
            </Link>
            <Link
              href="/diet"
              className="layer-card group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl border border-white/25 p-4 transition-all hover:-translate-y-1 hover:border-white/40"
            >
              <div className="flex items-start justify-between">
                <span className="glass-subtle flex h-11 w-11 items-center justify-center rounded-xl text-gold">
                  <NotebookIcon />
                </span>
                <span className="glass-chip flex h-7 w-7 items-center justify-center rounded-lg border text-ink-soft transition-colors group-hover:bg-white/10">
                  <ArrowUpRightIcon />
                </span>
              </div>
              <div>
                <div className="text-base font-semibold tracking-tight text-ink">饮食记录</div>
                <div className="mt-1 text-xs text-ink-soft">保存每一顿的选择</div>
              </div>
            </Link>
          </div>

          <Card className="relative overflow-hidden p-5 sm:p-6">
            <div className="absolute -right-7 bottom-[-54px] h-40 w-40 rounded-[32px] bg-tan-soft/70" />
            <div className="relative mb-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-faint">Inventory</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">库存概览</h2>
              </div>
              <Link
                href="/inventory"
                className="glass-chip flex h-9 w-9 items-center justify-center rounded-xl border text-ink-soft transition-colors hover:bg-white/10"
                aria-label="管理库存"
              >
                <ArrowUpRightIcon />
              </Link>
            </div>
            {isLoaded && ingredients.length === 0 ? (
              <p className="relative text-sm text-ink-soft">还没有记录任何食材，先去库存页添加一些吧。</p>
            ) : (
              <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
                {INGREDIENT_CATEGORIES.map((category) => (
                  <div key={category} className="glass-subtle rounded-xl border p-3.5">
                    <div className="text-2xl font-semibold leading-none tracking-tight text-ink">
                      {ingredients.filter((i) => i.category === category).length}
                    </div>
                    <div className="mt-2 text-xs font-medium text-ink-soft">{category}</div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </main>
      </div>
    </div>
  );
}
