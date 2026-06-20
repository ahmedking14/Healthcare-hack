import { cn, glass } from "@/lib/utils";

interface RegionProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "highlight" | "muted";
}

const variants = {
  default: glass.panel,
  highlight: cn(glass.panel, "border-accent/25 ring-1 ring-accent/10"),
  muted: cn(glass.panel, "opacity-95"),
};

export function Region({ title, subtitle, action, children, className, variant = "default" }: RegionProps) {
  return (
    <section className={cn(variants[variant], className)}>
      <header className="flex items-start justify-between gap-3 border-b border-border-subtle px-5 py-3.5">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}
