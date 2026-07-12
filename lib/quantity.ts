const COUNTABLE_UNITS = ["个", "颗", "棵", "根", "瓶", "包", "袋", "盒", "条", "块"];

export interface ParsedQuantity {
  count: number;
  unit: string;
}

// 只识别"阿拉伯数字 + 常见可数单位"（如 "5个"），中文数字（"一把"）或模糊表达
// （"大半瓶"、"少许"、"适量"）一律当作无法解析，交给粗粒度三档处理。
export function parseCountableQuantity(text: string): ParsedQuantity | null {
  const match = text.trim().match(/^(\d+(?:\.\d+)?)\s*([一-龥]+)$/);
  if (!match) return null;
  const [, numStr, unit] = match;
  if (!COUNTABLE_UNITS.includes(unit)) return null;
  const count = Number(numStr);
  if (!Number.isFinite(count)) return null;
  return { count, unit };
}
