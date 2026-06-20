"use client";

import { useAppStore } from "@/store/app-store";
import { getEventsForPatient } from "@/lib/mock-data/events";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertCircle,
  FileText,
  Pill,
  FlaskConical,
  ArrowRightLeft,
  MessageSquare,
  CalendarX,
} from "lucide-react";

const eventIcons: Record<string, React.ReactNode> = {
  admission: <Activity size={12} />,
  ed_visit: <AlertCircle size={12} />,
  specialist_note: <FileText size={12} />,
  medication_change: <Pill size={12} />,
  abnormal_lab: <FlaskConical size={12} />,
  referral: <ArrowRightLeft size={12} />,
  missed_task: <CalendarX size={12} />,
  patient_message: <MessageSquare size={12} />,
};

interface StoryRibbonProps {
  patientId: string;
}

export function StoryRibbon({ patientId }: StoryRibbonProps) {
  const { activeEventId, setActiveEvent } = useAppStore();
  const events = getEventsForPatient(patientId).slice(0, 10);

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex min-w-max items-start gap-0 px-1">
        {events.map((event, i) => (
          <div key={event.id} className="flex items-start">
            <button
              onClick={() => setActiveEvent(event.id === activeEventId ? null : event.id)}
              className={cn(
                "group relative flex w-28 flex-col items-center px-1",
                activeEventId === event.id && "opacity-100"
              )}
            >
              {/* Connector line */}
              {i > 0 && (
                <div className="absolute -left-14 top-3 h-px w-14 bg-border" />
              )}

              {/* Event dot */}
              <div
                className={cn(
                  "relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors",
                  event.unresolved
                    ? "border-warning bg-warning-subtle text-warning"
                    : "border-border bg-surface text-muted",
                  activeEventId === event.id && "border-accent bg-accent-subtle text-accent"
                )}
              >
                {eventIcons[event.type]}
              </div>

              {/* Event label */}
              <p className="mt-1.5 line-clamp-2 text-center text-[10px] font-medium leading-tight">
                {event.title}
              </p>
              <p className="mt-0.5 text-[9px] text-muted">{formatDate(event.date)}</p>

              {event.unresolved && (
                <span className="mt-0.5 rounded bg-warning-subtle px-1 text-[8px] font-medium text-warning">
                  Open
                </span>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
