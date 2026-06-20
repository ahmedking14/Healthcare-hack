"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/app-store";
import { getPatient } from "@/lib/mock-data/patients";
import { sortInboxItems } from "@/lib/scoring/priority-engine";
import { FilterTray } from "@/components/inbox/FilterTray";
import { PriorityBadge, AIBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatRelativeTime } from "@/lib/utils";
import {
  ArrowRight,
  User,
  Clock,
  MoreHorizontal,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function InboxPriorityBoard() {
  const { inboxItems, filters, inboxAction, setSelectedPatient } = useAppStore();
  const router = useRouter();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = sortInboxItems(
    inboxItems.filter((item) => {
      if (filters.priority !== "all" && item.predictedPriority !== filters.priority) return false;
      if (filters.patient !== "all" && item.patientId !== filters.patient) return false;
      if (filters.status !== "all" && item.status !== filters.status) return false;
      if (filters.owner !== "all" && item.owner !== filters.owner) return false;
      return true;
    })
  );

  const urgentCount = inboxItems.filter((i) => i.predictedPriority === "Urgent" && i.status === "new").length;

  const handleConvert = (patientId: string, itemId: string) => {
    inboxAction(itemId, "convert", "Converted to pre-visit prep workflow");
    setSelectedPatient(patientId);
    router.push(`/patient/${patientId}/prep`);
  };

  return (
    <div className="space-y-4 p-5">
      {/* Priority summary strip */}
      <div className="grid grid-cols-4 gap-3">
        {(["Urgent", "Today", "Routine", "FYI"] as const).map((p) => {
          const count = inboxItems.filter((i) => i.predictedPriority === p && i.status === "new").length;
          return (
            <div
              key={p}
              className={cn(
                "rounded-lg border p-3",
                p === "Urgent" && count > 0 ? "border-danger/30 bg-danger-subtle" : "border-border bg-surface"
              )}
            >
              <PriorityBadge priority={p} />
              <p className="mt-1 text-2xl font-semibold">{count}</p>
              <p className="text-xs text-muted">messages</p>
            </div>
          );
        })}
      </div>

      {urgentCount > 0 && (
        <div className="rounded-lg border border-danger/30 bg-danger-subtle px-4 py-2.5">
          <p className="text-sm font-medium text-danger">
            {urgentCount} urgent {urgentCount === 1 ? "item requires" : "items require"} immediate attention
          </p>
        </div>
      )}

      <FilterTray />

      {/* Inbox list */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface py-12 text-center">
            <p className="text-sm text-muted">No messages match current filters</p>
          </div>
        ) : (
          filtered.map((item) => {
            const patient = getPatient(item.patientId);
            return (
              <div
                key={item.id}
                className={cn(
                  "group rounded-lg border bg-surface transition-shadow hover:shadow-sm",
                  item.predictedPriority === "Urgent" ? "border-danger/20" : "border-border",
                  item.status !== "new" && "opacity-60"
                )}
              >
                {/* Decision unit: priority + rationale + action grouped */}
                <div className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <PriorityBadge priority={item.predictedPriority} />
                        {item.reviewRequired && (
                          <span className="rounded bg-warning-subtle px-1.5 py-0.5 text-[10px] font-medium text-warning">
                            Review required
                          </span>
                        )}
                        <AIBadge />
                        <span className="text-xs text-muted">{formatRelativeTime(item.receivedAt)}</span>
                        {item.status !== "new" && (
                          <span className="rounded bg-border-subtle px-1.5 py-0.5 text-[10px] capitalize text-muted">
                            {item.status}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2">
                        <Link
                          href={`/patient/${item.patientId}/prep`}
                          className="text-sm font-semibold hover:text-accent"
                          onClick={() => setSelectedPatient(item.patientId)}
                        >
                          {patient?.name}
                        </Link>
                        <span className="text-xs text-muted">· {item.senderType}</span>
                      </div>

                      <p className="mt-0.5 text-sm font-medium">{item.subject}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.body}</p>

                      {/* Rationale block */}
                      <div className="mt-3 rounded-md bg-ai-subtle/50 p-2.5">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-ai">
                          Priority rationale
                        </p>
                        <ul className="space-y-0.5">
                          {item.predictedReasons.map((r, i) => (
                            <li key={i} className="text-xs text-foreground">
                              · {r}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-xs">
                          <span className="font-medium text-accent">Suggested: </span>
                          {item.suggestedAction}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <div className="flex items-center gap-1 text-xs text-muted">
                        <Clock size={12} />
                        {item.estimatedEffort}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted">
                        <User size={12} />
                        {item.suggestedOwner}
                      </div>
                      <div className="relative">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => handleConvert(item.patientId, item.id)}
                        >
                          Convert to prep
                          <ArrowRight size={12} />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Action row */}
                  <div className="mt-3 flex items-center gap-2 border-t border-border-subtle pt-3">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedPatient(item.patientId);
                        router.push(`/patient/${item.patientId}/prep`);
                      }}
                    >
                      Open patient
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => inboxAction(item.id, "delegate", "Delegated to Jamie Torres, MA")}
                    >
                      Delegate
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => inboxAction(item.id, "snooze", "Snoozed for 24 hours")}
                    >
                      Snooze
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => inboxAction(item.id, "resolve", "Marked resolved")}
                    >
                      Resolve
                    </Button>

                    <div className="relative ml-auto">
                      <button
                        onClick={() => setOpenMenu(openMenu === item.id ? null : item.id)}
                        className="rounded p-1 text-muted hover:bg-border-subtle"
                      >
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
