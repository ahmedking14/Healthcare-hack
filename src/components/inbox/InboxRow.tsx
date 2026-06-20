"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, MoreHorizontal } from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { getPatient } from "@/lib/mock-data/patients";
import type { InboxItem } from "@/types";
import { PriorityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatRelativeTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface InboxRowProps {
  item: InboxItem;
  onPrepare: () => void;
}

export function InboxRow({ item, onPrepare }: InboxRowProps) {
  const { inboxAction } = useAppStore();
  const [expanded, setExpanded] = useState(item.predictedPriority === "Urgent");
  const [menuOpen, setMenuOpen] = useState(false);
  const patient = getPatient(item.patientId);

  return (
    <article
      className={cn(
        "glass-panel rounded-2xl transition-all",
        item.predictedPriority === "Urgent" && item.status === "new" && "ring-1 ring-danger/20",
        item.status !== "new" && "opacity-55"
      )}
    >
      {/* Compact decision row — priority + patient + action in one scan */}
      <div className="flex items-center gap-3 p-3.5">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="shrink-0 text-muted hover:text-foreground"
          aria-expanded={expanded}
        >
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <PriorityBadge priority={item.predictedPriority} />
            <span className="text-xs text-muted">{formatRelativeTime(item.receivedAt)}</span>
          </div>
          <p className="mt-0.5 truncate text-sm font-semibold">
            {patient?.name} — {item.subject}
          </p>
          {!expanded && (
            <p className="mt-0.5 truncate text-xs text-muted">{item.suggestedAction}</p>
          )}
        </div>

        {item.status === "new" && (
          <Button size="sm" variant="primary" onClick={onPrepare} className="shrink-0">
            Prepare visit
          </Button>
        )}

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-1.5 text-muted hover:glass-inset hover:text-foreground"
            aria-label="More actions"
          >
            <MoreHorizontal size={16} />
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
              <div className="glass-panel-strong absolute right-0 top-full z-20 mt-1 min-w-[140px] rounded-xl py-1 shadow-lg">
                <MenuItem onClick={() => { inboxAction(item.id, "delegate", "Delegated to MA"); setMenuOpen(false); }}>
                  Delegate to MA
                </MenuItem>
                <MenuItem onClick={() => { inboxAction(item.id, "snooze", "Snoozed 24h"); setMenuOpen(false); }}>
                  Snooze
                </MenuItem>
                <MenuItem onClick={() => { inboxAction(item.id, "resolve", "Resolved"); setMenuOpen(false); }}>
                  Mark resolved
                </MenuItem>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Expanded detail — on demand only */}
      {expanded && (
        <div className="border-t border-border-subtle px-4 pb-4 pt-3">
          <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">{item.body}</p>
          <ul className="mt-2 space-y-0.5">
            {item.predictedReasons.slice(0, 2).map((r) => (
              <li key={r} className="text-xs text-foreground">· {r}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs">
            <span className="font-medium text-accent">Next step:</span> {item.suggestedAction}
            <span className="text-muted"> · {item.estimatedEffort}</span>
          </p>
        </div>
      )}
    </article>
  );
}

function MenuItem({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full px-3 py-2 text-left text-xs text-foreground hover:glass-inset"
    >
      {children}
    </button>
  );
}
