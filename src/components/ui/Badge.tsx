import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "urgent" | "today" | "routine" | "fyi" | "ai" | "warning" | "success" | "danger";
  className?: string;
}

const variants = {
  default: "bg-border-subtle text-muted-foreground",
  urgent: "bg-danger-subtle text-danger font-semibold",
  today: "bg-warning-subtle text-warning font-semibold",
  routine: "bg-accent-subtle text-accent",
  fyi: "bg-border-subtle text-muted",
  ai: "bg-ai-subtle text-ai",
  warning: "bg-warning-subtle text-warning",
  success: "bg-accent-subtle text-accent",
  danger: "bg-danger-subtle text-danger",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, BadgeProps["variant"]> = {
    Urgent: "urgent",
    Today: "today",
    Routine: "routine",
    FYI: "fyi",
  };
  return <Badge variant={map[priority] ?? "default"}>{priority}</Badge>;
}

export function AIBadge() {
  return (
    <Badge variant="ai">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className="opacity-80">
        <path d="M5 0L6.18 3.82 10 5 6.18 6.18 5 10 3.82 6.18 0 5 3.82 3.82z" />
      </svg>
      AI
    </Badge>
  );
}
