import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Outlet } from "@tanstack/react-router";
import { Bell, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { BottomNav, Sidebar } from "./Sidebar";

function AuthGate({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoggingIn, login } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <div className="w-full max-w-sm space-y-6 p-8">
          {/* Logo mark */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-16 w-16 items-center justify-center rounded border border-accent/40 bg-accent/10">
              <svg
                viewBox="0 0 32 32"
                className="h-8 w-8 fill-accent"
                aria-hidden="true"
              >
                <rect x="2" y="16" width="10" height="14" rx="1" />
                <rect x="14" y="8" width="10" height="22" rx="1" />
                <rect x="26" y="2" width="4" height="28" rx="1" />
                <rect x="2" y="2" width="22" height="4" rx="1" />
              </svg>
            </div>
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
                Warehouse<span className="text-accent">Track</span>
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Material receiving, movement &amp; inventory
              </p>
            </div>
          </div>

          {/* Login card */}
          <div className="rounded border border-border bg-card p-6 space-y-4">
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              Sign in with Internet Identity to access the warehouse management
              system.
            </p>
            <Button
              className="w-full"
              onClick={login}
              disabled={isLoggingIn}
              data-ocid="login-btn"
            >
              {isLoggingIn ? "Connecting…" : "Sign in with Internet Identity"}
            </Button>
          </div>

          <p className="text-center font-mono text-[10px] text-muted-foreground">
            © {new Date().getFullYear()}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <AuthGate>
      <div className="flex h-screen overflow-hidden bg-background">
        {/* Sidebar — desktop only */}
        <div className="hidden md:flex">
          <Sidebar collapsed={collapsed} />
        </div>

        {/* Main area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top header */}
          <header
            className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card px-4"
            data-ocid="main-header"
          >
            <div className="flex items-center gap-3">
              {/* Collapse toggle — desktop only */}
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                className={cn(
                  "hidden md:flex h-8 w-8 items-center justify-center rounded text-muted-foreground",
                  "hover:bg-muted hover:text-foreground transition-smooth",
                )}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>

              {/* Mobile logo */}
              <span className="font-display text-sm font-bold text-foreground md:hidden">
                Warehouse<span className="text-accent">Track</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
              </button>
              <SystemStatus />
            </div>
          </header>

          {/* Scrollable content */}
          <main
            className="flex-1 overflow-y-auto bg-background pb-20 md:pb-0"
            id="main-content"
          >
            <Outlet />
          </main>
        </div>

        {/* Bottom nav — mobile only */}
        <BottomNav />
      </div>

      {/* Footer inside content (outside for better mobile) */}
      <footer className="hidden md:block border-t border-border bg-muted/20 px-4 py-2">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
            WarehouseTrack v1.0
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">
            © {new Date().getFullYear()}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Built with caffeine.ai
            </a>
          </span>
        </div>
      </footer>
    </AuthGate>
  );
}

function SystemStatus() {
  return (
    <div className="flex items-center gap-1.5 rounded border border-border bg-muted/40 px-2 py-1">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
        Online
      </span>
    </div>
  );
}
