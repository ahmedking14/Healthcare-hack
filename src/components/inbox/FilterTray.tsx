"use client";

import { useAppStore } from "@/store/app-store";
import { patients } from "@/lib/mock-data/patients";
import { cn } from "@/lib/utils";

export function FilterTray() {
  const { filters, setFilters, inboxItems } = useAppStore();

  const priorities = ["all", "Urgent", "Today", "Routine", "FYI"];
  const statuses = ["all", "new", "delegated", "snoozed", "resolved", "converted"];

  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="flex flex-wrap items-center gap-3">
        <FilterSelect
          label="Priority"
          value={filters.priority}
          options={priorities}
          onChange={(v) => setFilters({ priority: v })}
        />
        <FilterSelect
          label="Patient"
          value={filters.patient}
          options={["all", ...patients.map((p) => p.id)]}
          labels={["All patients", ...patients.map((p) => p.name)]}
          onChange={(v) => setFilters({ patient: v })}
        />
        <FilterSelect
          label="Status"
          value={filters.status}
          options={statuses}
          onChange={(v) => setFilters({ status: v })}
        />
        <FilterSelect
          label="Owner"
          value={filters.owner}
          options={["all", "Dr. Chen", "Unassigned", "Jamie Torres, MA"]}
          onChange={(v) => setFilters({ owner: v })}
        />

        <div className="ml-auto text-xs text-muted">
          {inboxItems.filter((i) => i.status === "new").length} unread
        </div>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  labels,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  labels?: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "rounded-md border border-border bg-background px-2 py-1 text-xs outline-none",
          "focus:border-accent"
        )}
      >
        {options.map((opt, i) => (
          <option key={opt} value={opt}>
            {labels?.[i] ?? opt}
          </option>
        ))}
      </select>
    </div>
  );
}
