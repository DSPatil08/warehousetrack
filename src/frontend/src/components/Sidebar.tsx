import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ClipboardList,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  MoveRight,
  PackageCheck,
  Shield,
  Warehouse,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    to: "/",
    icon: <LayoutDashboard className="h-4 w-4" />,
  },
  {
    label: "Receiving",
    to: "/receiving",
    icon: <PackageCheck className="h-4 w-4" />,
  },
  {
    label: "Movements",
    to: "/movements",
    icon: <MoveRight className="h-4 w-4" />,
  },
  {
    label: "Locations",
    to: "/locations",
    icon: <MapPin className="h-4 w-4" />,
  },
  {
    label: "Materials",
    to: "/materials",
    icon: <ClipboardList className="h-4 w-4" />,
  },
];

interface SidebarProps {
  collapsed?: boolean;
}

export function Sidebar({ collapsed = false }: SidebarProps) {
  const { isAuthenticated, isLoggingIn, login, logout, principalId } =
    useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <aside
      className={cn(
        "flex flex-col border-r border-border bg-card transition-smooth",
        collapsed ? "w-16" : "w-56",
      )}
      data-ocid="sidebar-nav"
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-2.5 border-b border-border px-4 py-4 h-14",
          collapsed && "justify-center px-0",
        )}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-accent">
          <Warehouse className="h-4 w-4 text-accent-foreground" />
        </div>
        {!collapsed && (
          <span className="font-display text-sm font-bold tracking-tight text-foreground">
            Warehouse<span className="text-accent">Track</span>
          </span>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 space-y-0.5 p-2" aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive =
            item.to === "/"
              ? currentPath === "/"
              : currentPath.startsWith(item.to);

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition-smooth",
                collapsed && "justify-center px-0",
                isActive
                  ? "bg-accent/15 text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              aria-current={isActive ? "page" : undefined}
              data-ocid={`nav-${item.label.toLowerCase()}`}
            >
              <span className="shrink-0">{item.icon}</span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer: User + Auth */}
      <div className="border-t border-border p-2 space-y-1">
        {isAuthenticated && principalId && (
          <div
            className={cn(
              "flex items-center gap-2 rounded px-3 py-2",
              collapsed && "justify-center px-0",
            )}
          >
            <Shield className="h-4 w-4 shrink-0 text-accent" />
            {!collapsed && (
              <span
                className="truncate font-mono text-[10px] text-muted-foreground"
                title={principalId}
              >
                {principalId.slice(0, 12)}…
              </span>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={isAuthenticated ? logout : login}
          disabled={isLoggingIn}
          className={cn(
            "flex w-full items-center gap-3 rounded px-3 py-2.5 text-sm font-medium transition-smooth",
            collapsed && "justify-center px-0",
            isAuthenticated
              ? "text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              : "text-muted-foreground hover:bg-accent/10 hover:text-accent",
          )}
          data-ocid="sidebar-auth-btn"
          aria-label={isAuthenticated ? "Logout" : "Login"}
        >
          {isAuthenticated ? (
            <LogOut className="h-4 w-4 shrink-0" />
          ) : (
            <LogIn className="h-4 w-4 shrink-0" />
          )}
          {!collapsed && (
            <span>
              {isLoggingIn
                ? "Connecting…"
                : isAuthenticated
                  ? "Logout"
                  : "Login"}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}

// ─── Mobile bottom nav ────────────────────────────────────────────────────────
export function BottomNav() {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-border bg-card md:hidden"
      data-ocid="bottom-nav"
      aria-label="Mobile navigation"
    >
      {navItems.map((item) => {
        const isActive =
          item.to === "/"
            ? currentPath === "/"
            : currentPath.startsWith(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-[10px] font-medium transition-smooth",
              isActive ? "text-accent" : "text-muted-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
