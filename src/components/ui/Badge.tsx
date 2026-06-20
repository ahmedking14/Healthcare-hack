import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "urgent" | "today" | "routine" | "fyi" | "ai" | "warning" | "success" | "danger";
  className?: string;
}

const variants = {
  default: "glass-inset text-muted-foreground",
  urgent: "bg-danger-subtle text-danger border border-danger/25 font-semibold",
  today: "bg-warning-subtle text-warning border border-warning/25 font-semibold",
  routine: "bg-accent-subtle text-accent border border-accent/20",
  fyi: "glass-inset text-muted",
  ai: "bg-ai-subtle text-ai border border-ai/20",
  warning: "bg-warning-subtle text-warning border border-warning/25",
  success: "bg-accent-subtle text-accent border border-accent/25",
  danger: "bg-danger-subtle text-danger border border-danger/25",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-medium backdrop-blur-sm",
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
