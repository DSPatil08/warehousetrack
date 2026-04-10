import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as cn } from "./index-DCfR8W59.js";
import { y as MaterialStatus, M as MovementType, R as ReceiptStatus } from "./useBackend-C43myi-0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]];
const ChevronUp = createLucideIcon("chevron-up", __iconNode);
var DirectionContext = reactExports.createContext(void 0);
function useDirection(localDir) {
  const globalDir = reactExports.useContext(DirectionContext);
  return localDir || globalDir || "ltr";
}
function clamp(value, [min, max]) {
  return Math.min(max, Math.max(min, value));
}
const variantClasses = {
  success: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  warning: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  destructive: "bg-red-500/15 text-red-400 border-red-500/30",
  info: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  neutral: "bg-muted text-muted-foreground border-border",
  accent: "bg-accent/15 text-accent border-accent/30"
};
function StatusBadge({
  label,
  variant = "neutral",
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-widest uppercase",
        variantClasses[variant],
        className
      ),
      children: label
    }
  );
}
function MaterialStatusBadge({ status }) {
  const map = {
    [MaterialStatus.available]: { label: "Available", variant: "success" },
    [MaterialStatus.reserved]: { label: "Reserved", variant: "warning" },
    [MaterialStatus.damaged]: { label: "Damaged", variant: "destructive" }
  };
  const cfg = map[status] ?? {
    label: status,
    variant: "neutral"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { label: cfg.label, variant: cfg.variant });
}
function ReceiptStatusBadge({ status }) {
  const map = {
    [ReceiptStatus.pending]: { label: "Pending", variant: "warning" },
    [ReceiptStatus.inProgress]: { label: "In Progress", variant: "accent" },
    [ReceiptStatus.completed]: { label: "Completed", variant: "success" }
  };
  const cfg = map[status] ?? {
    label: status,
    variant: "neutral"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { label: cfg.label, variant: cfg.variant });
}
function MovementTypeBadge({ type }) {
  const map = {
    [MovementType.receiving]: { label: "Receiving", variant: "success" },
    [MovementType.transfer]: { label: "Transfer", variant: "info" },
    [MovementType.pick]: { label: "Pick", variant: "accent" },
    [MovementType.adjustment]: { label: "Adjustment", variant: "warning" },
    [MovementType.damage]: { label: "Damage", variant: "destructive" }
  };
  const cfg = map[type] ?? { label: type, variant: "neutral" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { label: cfg.label, variant: cfg.variant });
}
export {
  ChevronUp as C,
  MaterialStatusBadge as M,
  ReceiptStatusBadge as R,
  MovementTypeBadge as a,
  clamp as c,
  useDirection as u
};
