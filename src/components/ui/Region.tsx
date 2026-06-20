import { cn } from "@/lib/utils";

interface RegionProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "highlight" | "muted";
}

const variants = {
  default: "border-border bg-surface",
  highlight: "border-accent/25 bg-accent-subtle/20",
  muted: "border-border-subtle bg-background",
};

/** Gestalt common region — groups related content in one bounded surface */
export function Region({ title, subtitle, action, children, className, variant = "default" }: RegionProps) {
  return (
    <section
      className={cn(
        "rounded-xl border shadow-sm",
        variants[variant],
        className
      )}
    >
      <header className="flex items-start justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-foreground">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
        {action}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}
