"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/app-store";
import { patients } from "@/lib/mock-data/patients";
import { sortInboxItems } from "@/lib/scoring/priority-engine";
import { InboxRow } from "@/components/inbox/InboxRow";
import { NeedsAttentionBar } from "@/components/shell/NeedsAttentionBar";
import { PriorityBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function InboxPriorityBoard() {
  const { inboxItems, filters, setFilters, setSelectedPatient } = useAppStore();
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);

  const filtered = sortInboxItems(
    inboxItems.filter((item) => {
      if (filters.priority !== "all" && item.predictedPriority !== filters.priority) return false;
      if (filters.patient !== "all" && item.patientId !== filters.patient) return false;
      if (filters.status !== "all" && item.status !== filters.status) return false;
      if (filters.owner !== "all" && item.owner !== filters.owner) return false;
      return true;
    })
  );

  const buckets = (["Urgent", "Today", "Routine", "FYI"] as const).map((p) => ({
    label: p,
    count: inboxItems.filter((i) => i.predictedPriority === p && i.status === "new").length,
  }));

  const handlePrepare = (patientId: string, itemId: string) => {
    useAppStore.getState().inboxAction(itemId, "convert", "Converted to pre-visit prep");
    setSelectedPatient(patientId);
    router.push(`/patient/${patientId}/prep`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4 p-5">
      <NeedsAttentionBar />

      {/* One-line priority summary — tap to filter */}
      <div className="flex flex-wrap items-center gap-2">
        {buckets.map(({ label, count }) => (
          <button
            key={label}
            type="button"
            onClick={() =>
              setFilters({ priority: filters.priority === label ? "all" : label })
            }
            className={cn(
              "flex items-center gap-2 rounded-xl px-3 py-1.5 text-xs transition-all",
              filters.priority === label
                ? "btn-accent shadow-sm"
                : "glass-inset text-muted-foreground hover:text-foreground"
            )}
          >
            <PriorityBadge priority={label} />
            <span className="font-semibold">{count}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="ml-auto text-xs text-muted hover:text-foreground"
        >
          {showFilters ? "Hide filters" : "Filters"}
        </button>
      </div>

      {showFilters && (
        <div className="glass-inset flex flex-wrap gap-3 rounded-xl p-3 text-xs">
          <FilterSelect label="Patient" value={filters.patient} options={["all", ...patients.map((p) => p.id)]} labels={["All", ...patients.map((p) => p.name.split(" ")[0])]} onChange={(v) => setFilters({ patient: v })} />
          <FilterSelect label="Status" value={filters.status} options={["all", "new", "delegated", "resolved"]} onChange={(v) => setFilters({ status: v })} />
        </div>
      )}

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl py-10 text-center text-sm text-muted">
            No messages match filters
          </div>
        ) : (
          filtered.map((item) => (
            <InboxRow
              key={item.id}
              item={item}
              onPrepare={() => handlePrepare(item.patientId, item.id)}
            />
          ))
        )}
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
    <label className="flex items-center gap-1.5">
      <span className="text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="glass-inset rounded-lg px-2 py-1 outline-none"
      >
        {options.map((opt, i) => (
          <option key={opt} value={opt}>
            {labels?.[i] ?? opt}
          </option>
        ))}
      </select>
    </label>
  );
}
