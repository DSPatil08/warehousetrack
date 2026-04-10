import { cn } from "@/lib/utils";
import {
  MaterialStatus,
  MovementType,
  ReceiptStatus,
} from "../types/warehouse";

type BadgeVariant =
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "neutral"
  | "accent";

const variantClasses: Record<BadgeVariant, string> = {
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  destructive: "bg-red-500/15 text-red-400 border-red-500/30",
  info: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  neutral: "bg-muted text-muted-foreground border-border",
  accent: "bg-accent/15 text-accent border-accent/30",
};

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

export function StatusBadge({
  label,
  variant = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest uppercase",
        variantClasses[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}

// ─── Typed badge helpers ───────────────────────────────────────────────────────

export function MaterialStatusBadge({ status }: { status: MaterialStatus }) {
  const map: Record<MaterialStatus, { label: string; variant: BadgeVariant }> =
    {
      [MaterialStatus.available]: { label: "Available", variant: "success" },
      [MaterialStatus.reserved]: { label: "Reserved", variant: "warning" },
      [MaterialStatus.damaged]: { label: "Damaged", variant: "destructive" },
    };
  const cfg = map[status] ?? {
    label: status,
    variant: "neutral" as BadgeVariant,
  };
  return <StatusBadge label={cfg.label} variant={cfg.variant} />;
}

export function ReceiptStatusBadge({ status }: { status: ReceiptStatus }) {
  const map: Record<ReceiptStatus, { label: string; variant: BadgeVariant }> = {
    [ReceiptStatus.pending]: { label: "Pending", variant: "warning" },
    [ReceiptStatus.inProgress]: { label: "In Progress", variant: "accent" },
    [ReceiptStatus.completed]: { label: "Completed", variant: "success" },
  };
  const cfg = map[status] ?? {
    label: status,
    variant: "neutral" as BadgeVariant,
  };
  return <StatusBadge label={cfg.label} variant={cfg.variant} />;
}

export function MovementTypeBadge({ type }: { type: MovementType }) {
  const map: Record<MovementType, { label: string; variant: BadgeVariant }> = {
    [MovementType.receiving]: { label: "Receiving", variant: "success" },
    [MovementType.transfer]: { label: "Transfer", variant: "info" },
    [MovementType.pick]: { label: "Pick", variant: "accent" },
    [MovementType.adjustment]: { label: "Adjustment", variant: "warning" },
    [MovementType.damage]: { label: "Damage", variant: "destructive" },
  };
  const cfg = map[type] ?? { label: type, variant: "neutral" as BadgeVariant };
  return <StatusBadge label={cfg.label} variant={cfg.variant} />;
}
