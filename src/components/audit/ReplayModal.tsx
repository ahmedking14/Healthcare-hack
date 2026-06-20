"use client";

import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/Button";
import { AIBadge } from "@/components/ui/Badge";
import { X } from "lucide-react";

export function ReplayModal() {
  const { auditEvents, replayEventId, setReplayEvent } = useAppStore();
  const event = auditEvents.find((e) => e.id === replayEventId);

  if (!event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-lg border border-border bg-surface shadow-xl">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold">AI Event Replay</h3>
            <AIBadge />
          </div>
          <button onClick={() => setReplayEvent(null)} className="text-muted hover:text-foreground">
            <X size={16} />
          </button>
        </div>

        <div className="space-y-4 p-4">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">What the model saw</p>
            <ul className="space-y-1">
              {(event.sourceInputs ?? ["No source inputs recorded"]).map((input, i) => (
                <li key={i} className="rounded bg-border-subtle px-2 py-1 text-xs">
                  {input}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">What it produced</p>
            <div className="rounded border border-ai/30 bg-ai-subtle p-3 text-xs">
              {event.afterValue ?? event.explanation}
            </div>
            {event.confidence && (
              <p className="mt-1 text-[10px] text-muted">
                Confidence: {Math.round(event.confidence * 100)}% · Action: {event.modelActionType}
              </p>
            )}
          </div>

          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">Clinician outcome</p>
            <div className="rounded border border-border p-3 text-xs">
              Status: <strong>{event.signOffStatus}</strong>
              {event.overrideReason && (
                <p className="mt-1 italic text-muted">Override: {event.overrideReason}</p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-border px-4 py-3">
          <Button variant="secondary" onClick={() => setReplayEvent(null)} className="w-full">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
