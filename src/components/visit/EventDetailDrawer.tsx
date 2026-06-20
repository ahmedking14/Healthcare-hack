"use client";

import { useAppStore } from "@/store/app-store";
import { clinicalEvents } from "@/lib/mock-data/events";
import { formatDate } from "@/lib/utils";
import { X } from "lucide-react";

export function EventDetailDrawer() {
  const { activeEventId, setActiveEvent } = useAppStore();
  const event = clinicalEvents.find((e) => e.id === activeEventId);

  if (!event) return null;

  return (
    <div className="rounded-lg border border-accent/30 bg-accent-subtle/20 p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-accent">{event.type.replace("_", " ")}</p>
          <h3 className="mt-0.5 text-sm font-semibold">{event.title}</h3>
          <p className="text-xs text-muted">{formatDate(event.date)} · {event.sourceReference}</p>
        </div>
        <button onClick={() => setActiveEvent(null)} className="text-muted hover:text-foreground">
          <X size={14} />
        </button>
      </div>

      <p className="mt-2 text-sm leading-relaxed">{event.summary}</p>

      {event.relevanceNote && (
        <div className="mt-2 rounded bg-surface p-2 text-xs">
          <span className="font-medium text-accent">Relevance: </span>
          {event.relevanceNote}
        </div>
      )}

      <p className="mt-2 text-[10px] text-muted">Source: {event.sourceType}</p>
    </div>
  );
}
