import { NextResponse } from "next/server";
import { callDeepSeek } from "@/lib/deepseek";
import { buildMatchIngredientsSystemPrompt, buildMatchIngredientsUserPrompt } from "@/lib/promptBuilder";
import type { MatchIngredientsResponse } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "请求格式不正确" }, { status: 400 });
  }

  const { dishName, stockNames } = (body ?? {}) as { dishName?: unknown; stockNames?: unknown };
  if (typeof dishName !== "string" || !dishName.trim() || !Array.isArray(stockNames)) {
    return NextResponse.json({ ok: false, message: "请求参数不合法" }, { status: 400 });
  }

  if (stockNames.length === 0) {
    return NextResponse.json<MatchIngredientsResponse>({ ok: true, matchedNames: [] });
  }

  try {
    const raw = await callDeepSeek(
      buildMatchIngredientsSystemPrompt(),
      buildMatchIngredientsUserPrompt(dishName, stockNames as string[])
    );
    const parsed = JSON.parse(raw);
    const matchedNames = Array.isArray(parsed?.matchedNames)
      ? parsed.matchedNames.filter(
          (n: unknown): n is string => typeof n === "string" && stockNames.includes(n)
        )
      : [];
    return NextResponse.json<MatchIngredientsResponse>({ ok: true, matchedNames });
  } catch {
    // 这只是一个便利性的预填功能，失败时优雅降级为空候选，不阻塞记录流程。
    return NextResponse.json<MatchIngredientsResponse>({ ok: true, matchedNames: [] });
  }
}
