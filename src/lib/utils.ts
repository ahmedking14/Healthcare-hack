export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

/** Shared glass surface classes */
export const glass = {
  panel: "glass-panel rounded-2xl",
  panelStrong: "glass-panel-strong rounded-2xl",
  inset: "glass-inset rounded-xl",
  card: "glass-panel rounded-xl",
} as const;

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return hours + "h ago";
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  return days + "d ago";
}

export function priorityOrder(p: string): number {
  const map: Record<string, number> = { Urgent: 0, Today: 1, Routine: 2, FYI: 3 };
  return map[p] ?? 4;
}
