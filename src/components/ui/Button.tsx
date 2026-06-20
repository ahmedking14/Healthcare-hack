import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "warning";
  size?: "sm" | "md" | "lg";
}

const variants = {
  primary: "btn-accent rounded-xl font-semibold",
  secondary: "glass-inset rounded-xl text-foreground hover:bg-surface-elevated border border-border",
  ghost: "rounded-xl text-muted-foreground hover:glass-inset hover:text-foreground",
  danger: "rounded-xl bg-danger-subtle text-danger border border-danger/20 hover:opacity-90",
  warning: "rounded-xl bg-warning-subtle text-warning border border-warning/20 hover:opacity-90",
};

const sizes = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3.5 py-2 text-sm",
  lg: "px-4 py-2.5 text-sm",
};

export function Button({
  children,
  className,
  variant = "secondary",
  size = "md",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
