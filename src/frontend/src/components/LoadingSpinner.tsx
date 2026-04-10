import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

export function LoadingSpinner({
  size = "md",
  className,
  label = "Loading…",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-2",
    lg: "h-12 w-12 border-[3px]",
  };

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
      aria-busy="true"
      aria-label={label}
    >
      <div
        className={cn(
          "animate-spin rounded-full border-muted-foreground border-t-accent",
          sizeClasses[size],
        )}
      />
      {size !== "sm" && (
        <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
          {label}
        </span>
      )}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="flex h-full min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" label="Loading data…" />
    </div>
  );
}
