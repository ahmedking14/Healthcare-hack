"use client";

import { useAppStore } from "@/store/app-store";
import { Card } from "@/components/ui/Card";
import { AIBadge, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Eye, FileText } from "lucide-react";

interface HiddenNoteCardProps {
  patientId: string;
}

export function HiddenNoteCard({ patientId }: HiddenNoteCardProps) {
  const { hiddenNotesState, revealHiddenNote } = useAppStore();
  const note = hiddenNotesState.find((n) => n.patientId === patientId);

  if (!note) return null;

  return (
    <Card
      title="Buried Specialist Note"
      action={
        <div className="flex items-center gap-1.5">
          <AIBadge />
          {!note.revealed && <Badge variant="warning">Hidden</Badge>}
        </div>
      }
    >
      {!note.revealed ? (
        <div className="text-center py-4">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-ai-subtle">
            <FileText size={18} className="text-ai" />
          </div>
          <p className="text-sm font-medium">Specialist note matched to visit agenda</p>
          <p className="mt-1 text-xs text-muted">{note.relevanceReason}</p>
          <Button
            variant="primary"
            size="md"
            className="mt-4"
            onClick={() => revealHiddenNote(patientId)}
          >
            <Eye size={14} />
            Reveal note
          </Button>
        </div>
      ) : (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">{note.title}</p>
              <p className="text-xs text-muted">{note.author} · {note.date}</p>
            </div>
            <Badge variant="success">Revealed</Badge>
          </div>
          <div className="rounded-md border border-ai/20 bg-ai-subtle/30 p-3">
            <p className="text-xs leading-relaxed whitespace-pre-wrap">{note.fullText}</p>
          </div>
          <p className="mt-2 text-xs text-muted">
            <span className="font-medium text-ai">Why surfaced: </span>
            {note.relevanceReason}
          </p>
        </div>
      )}
    </Card>
  );
}
