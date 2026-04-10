// Re-export backend types with frontend-friendly aliases
export type {
  MaterialView,
  ZoneView,
  BinView,
  ReceiptView,
  ReceiptLineItemView,
  Movement,
  DashboardStats,
} from "../backend";

export { MaterialStatus, MovementType, ReceiptStatus } from "../backend";

// Frontend-only helpers
export interface NavItem {
  label: string;
  path: string;
  icon: string;
  adminOnly?: boolean;
}

export type UserRole = "admin" | "user" | "guest";

export interface AuthUser {
  principalId: string;
  name: string;
  role: UserRole;
}
