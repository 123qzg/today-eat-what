import { Card } from "@/components/ui/Card";
import type { ShoppingListItem } from "@/lib/types";

export function ShoppingList({ items }: { items: ShoppingListItem[] }) {
  return (
    <Card>
      <h3 className="mb-2 font-semibold text-ink">本次所需食材清单</h3>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.name} className="flex justify-between text-sm text-ink">
            <span>{item.name}</span>
            <span className="text-ink-soft">{item.amount}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
