import { Card } from "@/components/ui/Card";
import { DietRecordItem } from "@/components/diet/DietRecordItem";
import type { DietRecord } from "@/lib/types";

function formatDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((today.getTime() - date.getTime()) / 86400000);
  if (diffDays === 0) return "今天";
  if (diffDays === 1) return "昨天";
  return `${m}月${d}日`;
}

export function DietRecordList({ records }: { records: DietRecord[] }) {
  if (records.length === 0) {
    return (
      <Card className="text-center text-sm text-ink-soft">
        还没有饮食记录，点击上方按钮开始记录吧。
      </Card>
    );
  }

  const dates = Array.from(new Set(records.map((r) => r.date))).sort((a, b) => (a < b ? 1 : -1));

  return (
    <div className="flex flex-col gap-4">
      {dates.map((date) => {
        const dayRecords = records.filter((r) => r.date === date);
        return (
          <Card key={date}>
            <h3 className="mb-1 text-sm font-semibold text-ink-soft">{formatDateLabel(date)}</h3>
            <div>
              {dayRecords.map((record) => (
                <DietRecordItem key={record.id} record={record} />
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
