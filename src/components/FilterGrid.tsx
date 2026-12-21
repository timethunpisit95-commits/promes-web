"use client";
import { useState } from "react";

export type FilterItem = { id: string; values: Record<string, string>; card: React.ReactNode };
export type FilterDef = { key: string; label: string; options: { value: string; label: string }[] };

/** กรองการ์ดตามหลายเงื่อนไข (เช่น ประเภทหน่วยงาน และ solution) */
export function FilterGrid({ items, filters, allLabel, emptyLabel }: {
  items: FilterItem[]; filters: FilterDef[]; allLabel: string; emptyLabel: string;
}) {
  const [sel, setSel] = useState<Record<string, string>>({});
  const shown = items.filter((i) => filters.every((f) => !sel[f.key] || i.values[f.key] === sel[f.key]));
  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {filters.map((f) => (
          <label key={f.key} className="flex w-full min-w-0 flex-col gap-1 text-sm font-semibold sm:w-auto">
            {f.label}
            <select
              className="min-h-11 w-full max-w-full rounded-lg border border-line-strong bg-card px-3 text-base font-normal sm:w-auto sm:max-w-xs"
              value={sel[f.key] ?? ""}
              onChange={(e) => setSel({ ...sel, [f.key]: e.target.value })}
            >
              <option value="">{allLabel}</option>
              {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        ))}
      </div>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => <li key={i.id}>{i.card}</li>)}
      </ul>
      {shown.length === 0 && <p className="mt-8 text-muted">{emptyLabel}</p>}
    </div>
  );
}
