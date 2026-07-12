"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { DietRecordList } from "@/components/diet/DietRecordList";
import { HomemadeForm } from "@/components/diet/HomemadeForm";
import { TakeoutForm } from "@/components/diet/TakeoutForm";
import { useDietRecords } from "@/hooks/useDietRecords";

export default function DietRecordsPage() {
  const { records, isLoaded, addTakeoutRecord, addHomemadeRecord } = useDietRecords();
  const [takeoutOpen, setTakeoutOpen] = useState(false);
  const [homemadeOpen, setHomemadeOpen] = useState(false);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <PageHeader
        title="饮食记录"
        backHref="/"
        right={
          <Link href="/diet/library" className="text-sm font-medium text-ink hover:underline">
            菜谱库 →
          </Link>
        }
      />

      <div className="mb-6 flex gap-2">
        <Button variant="secondary" onClick={() => setTakeoutOpen(true)}>
          + 记录外卖/外食
        </Button>
        <Button variant="secondary" onClick={() => setHomemadeOpen(true)}>
          + 记录自制菜
        </Button>
      </div>

      {isLoaded && <DietRecordList records={records} />}

      <TakeoutForm
        open={takeoutOpen}
        onClose={() => setTakeoutOpen(false)}
        onSubmit={addTakeoutRecord}
      />
      <HomemadeForm
        open={homemadeOpen}
        onClose={() => setHomemadeOpen(false)}
        onSubmit={addHomemadeRecord}
      />
    </main>
  );
}
