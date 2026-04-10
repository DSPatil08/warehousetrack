import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  ArrowRightLeft,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Clock,
  Layers,
  MapPin,
  Package,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { MaterialView, Movement } from "../backend.d.ts";
import { ErrorAlert } from "../components/ErrorBoundary";
import {
  MaterialStatusBadge,
  MovementTypeBadge,
} from "../components/StatusBadge";
import {
  useDashboardStats,
  useGetSampleData,
  useMaterials,
  useMovementsByMaterial,
} from "../hooks/useBackend";

// ─── Sort helpers ─────────────────────────────────────────────────────────────
type SortKey = "sku" | "name" | "quantity" | "unitOfMeasure" | "status";
type SortDir = "asc" | "desc";

function sortMaterials(
  items: MaterialView[],
  key: SortKey,
  dir: SortDir,
): MaterialView[] {
  return [...items].sort((a, b) => {
    let cmp = 0;
    if (key === "quantity") {
      cmp = Number(a.quantity - b.quantity);
    } else {
      cmp = String(a[key]).localeCompare(String(b[key]));
    }
    return dir === "asc" ? cmp : -cmp;
  });
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  if (!ms) return "—";
  return new Date(ms).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  loading,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  loading: boolean;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-r border-border bg-card px-5 py-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-accent/10 text-accent shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        {loading ? (
          <Skeleton className="mt-1 h-6 w-16" />
        ) : (
          <p className="inventory-mono text-xl text-foreground">{value}</p>
        )}
      </div>
    </div>
  );
}

const SKELETON_ROWS = [0, 1, 2, 3, 4, 5, 6, 7] as const;
const SKELETON_COLS = [0, 1, 2, 3, 4, 5] as const;

// ─── Table skeleton ───────────────────────────────────────────────────────────
function TableSkeleton() {
  return (
    <>
      {SKELETON_ROWS.map((i) => (
        <tr
          key={`sk-row-${i}`}
          className={cn(
            "border-b border-border",
            i % 2 === 0 ? "bg-card/40" : "bg-background",
          )}
        >
          {SKELETON_COLS.map((j) => (
            <td key={`sk-col-${j}`} className="px-4 py-3">
              <Skeleton className="h-4 w-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

// ─── Material slide-over panel ────────────────────────────────────────────────
function MaterialPanel({
  material,
  onClose,
}: {
  material: MaterialView;
  onClose: () => void;
}) {
  const { data: movements, isLoading } = useMovementsByMaterial(material.sku);
  const recent: Movement[] = useMemo(
    () => (movements ?? []).slice(0, 5),
    [movements],
  );

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex h-full w-full bg-transparent p-0"
      aria-label="Material details"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/70 backdrop-blur-[2px]"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Enter" && onClose()}
        role="presentation"
      />

      {/* Panel */}
      <div className="relative ml-auto flex h-full w-full max-w-[440px] flex-col border-l border-border bg-card shadow-2xl">
        {/* Panel header */}
        <div className="flex items-start justify-between gap-3 border-b border-border px-6 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Material Detail
            </p>
            <h2 className="mt-0.5 text-lg font-semibold font-display text-foreground leading-tight">
              {material.name}
            </h2>
            <p className="font-mono text-xs text-accent">{material.sku}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-0.5 rounded-sm p-1 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Close panel"
            data-ocid="panel-close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ScrollArea className="flex-1">
          <div className="space-y-5 px-6 py-5">
            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-sm border border-border bg-background p-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  Status
                </p>
                <MaterialStatusBadge status={material.status} />
              </div>
              <div className="rounded-sm border border-border bg-background p-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  Quantity
                </p>
                <span className="inventory-mono text-base text-foreground">
                  {material.quantity.toString()}
                  <span className="ml-1 text-xs text-muted-foreground font-mono uppercase">
                    {material.unitOfMeasure}
                  </span>
                </span>
              </div>
              <div className="rounded-sm border border-border bg-background p-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  Unit of Measure
                </p>
                <span className="font-mono text-sm text-foreground uppercase">
                  {material.unitOfMeasure}
                </span>
              </div>
              <div className="rounded-sm border border-border bg-background p-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  SKU
                </p>
                <span className="font-mono text-sm text-accent">
                  {material.sku}
                </span>
              </div>
            </div>

            {material.description && (
              <div className="rounded-sm border border-border bg-background p-3">
                <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                  Description
                </p>
                <p className="text-sm text-foreground">
                  {material.description}
                </p>
              </div>
            )}

            <Separator />

            {/* Recent movements */}
            <div>
              <p className="mb-3 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                <ArrowRightLeft className="h-3.5 w-3.5" />
                Last 5 Movements
              </p>

              {isLoading ? (
                <div className="space-y-2">
                  {["mv-sk-0", "mv-sk-1", "mv-sk-2"].map((k) => (
                    <Skeleton key={k} className="h-16 w-full" />
                  ))}
                </div>
              ) : recent.length === 0 ? (
                <div
                  className="rounded-sm border border-dashed border-border px-4 py-6 text-center"
                  data-ocid="panel-empty-movements"
                >
                  <Clock className="mx-auto mb-2 h-5 w-5 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    No movements recorded yet
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {recent.map((mv) => (
                    <div
                      key={mv.id}
                      className="rounded-sm border border-border bg-background px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <MovementTypeBadge type={mv.movementType} />
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {formatTimestamp(mv.timestamp)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                        <span className="truncate min-w-0">
                          {mv.fromLocation || "—"}
                        </span>
                        <span className="text-accent shrink-0">→</span>
                        <span className="truncate min-w-0">
                          {mv.toLocation || "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[10px] text-muted-foreground font-mono">
                          By:{" "}
                          <span className="text-foreground">
                            {mv.user || "—"}
                          </span>
                        </span>
                        <span className="inventory-mono text-xs text-foreground">
                          ×{mv.qty.toString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </div>
    </dialog>
  );
}

// ─── Sort header cell ─────────────────────────────────────────────────────────
function SortTh({
  label,
  sortKey,
  current,
  dir,
  onSort,
  className,
}: {
  label: string;
  sortKey: SortKey;
  current: SortKey;
  dir: SortDir;
  onSort: (k: SortKey) => void;
  className?: string;
}) {
  const active = current === sortKey;
  return (
    <th
      className={cn(
        "px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground cursor-pointer select-none hover:text-foreground transition-smooth",
        className,
      )}
      onClick={() => onSort(sortKey)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSort(sortKey)}
      data-ocid={`sort-${sortKey}`}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {active ? (
          dir === "asc" ? (
            <ChevronUp className="h-3 w-3 text-accent" />
          ) : (
            <ChevronDown className="h-3 w-3 text-accent" />
          )
        ) : (
          <ChevronDown className="h-3 w-3 opacity-30" />
        )}
      </span>
    </th>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  // ── URL-persisted search ──
  const [search, setSearch] = useState(() => {
    if (typeof window !== "undefined") {
      return new URLSearchParams(window.location.search).get("q") ?? "";
    }
    return "";
  });

  const updateSearch = useCallback((val: string) => {
    setSearch(val);
    const params = new URLSearchParams(window.location.search);
    if (val) params.set("q", val);
    else params.delete("q");
    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", newUrl);
  }, []);

  // ── Sort state ──
  const [sortKey, setSortKey] = useState<SortKey>("sku");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const handleSort = useCallback(
    (key: SortKey) => {
      if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      else {
        setSortKey(key);
        setSortDir("asc");
      }
    },
    [sortKey],
  );

  // ── Data queries ──
  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useDashboardStats();

  const {
    data: materials,
    isLoading: matLoading,
    error: matError,
    refetch: refetchMaterials,
  } = useMaterials();

  const sampleData = useGetSampleData();

  const [selectedMaterial, setSelectedMaterial] = useState<MaterialView | null>(
    null,
  );

  // ── Filter + sort ──
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = materials ?? [];
    const matched = q
      ? base.filter(
          (m) =>
            m.sku.toLowerCase().includes(q) ||
            m.name.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q),
        )
      : base;
    return sortMaterials(matched, sortKey, sortDir);
  }, [materials, search, sortKey, sortDir]);

  const handleRefresh = useCallback(() => {
    refetchStats();
    refetchMaterials();
  }, [refetchStats, refetchMaterials]);

  const isEmpty =
    !statsLoading &&
    !matLoading &&
    !stats?.totalMaterials &&
    !materials?.length;

  const error =
    (statsError instanceof Error ? statsError : null) ??
    (matError instanceof Error ? matError : null);

  return (
    <div className="flex flex-col">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4 border-b border-border bg-card px-6 py-4">
        <div>
          <h1 className="text-xl font-semibold font-display text-foreground leading-none">
            Inventory Dashboard
          </h1>
          <p className="mt-1 text-[11px] font-mono text-muted-foreground uppercase tracking-widest">
            Live stock overview
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isEmpty && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => sampleData.mutate()}
              disabled={sampleData.isPending}
              data-ocid="btn-load-sample"
              className="font-mono text-xs uppercase tracking-wide gap-2"
            >
              {sampleData.isPending ? "Loading…" : "Load Sample Data"}
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={matLoading || statsLoading}
            data-ocid="btn-refresh"
            className="gap-2 font-mono text-xs uppercase tracking-wide"
          >
            <RefreshCw
              className={cn(
                "h-3.5 w-3.5",
                (matLoading || statsLoading) && "animate-spin",
              )}
            />
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <div className="px-6 pt-4">
          <ErrorAlert error={error} />
        </div>
      )}

      {/* Stats row */}
      <div
        className="grid grid-cols-2 border-b border-border md:grid-cols-4"
        data-ocid="stats-grid"
      >
        <StatCard
          icon={Package}
          label="Total Materials"
          value={stats?.totalMaterials?.toString() ?? "0"}
          loading={statsLoading}
        />
        <StatCard
          icon={BarChart3}
          label="Total Qty Units"
          value={stats?.totalQuantity?.toString() ?? "0"}
          loading={statsLoading}
        />
        <StatCard
          icon={MapPin}
          label="Active Zones"
          value={stats?.zonesCount?.toString() ?? "0"}
          loading={statsLoading}
        />
        <StatCard
          icon={Layers}
          label="Bins"
          value={stats?.binsCount?.toString() ?? "0"}
          loading={statsLoading}
        />
      </div>

      {/* Table section */}
      <div className="flex flex-1 flex-col bg-background">
        {/* Toolbar */}
        <div className="flex items-center gap-3 border-b border-border bg-card/50 px-5 py-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search SKU, name, description…"
              value={search}
              onChange={(e) => updateSearch(e.target.value)}
              className="h-8 border-border bg-background pl-9 pr-8 font-mono text-xs"
              data-ocid="input-search"
            />
            {search && (
              <button
                type="button"
                onClick={() => updateSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {matLoading ? "…" : `${filtered.length} items`}
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-sm">
            <thead className="sticky top-0 z-10 border-b-2 border-border bg-card">
              <tr>
                <SortTh
                  label="SKU"
                  sortKey="sku"
                  current={sortKey}
                  dir={sortDir}
                  onSort={handleSort}
                  className="w-[120px]"
                />
                <SortTh
                  label="Name"
                  sortKey="name"
                  current={sortKey}
                  dir={sortDir}
                  onSort={handleSort}
                />
                <SortTh
                  label="Qty"
                  sortKey="quantity"
                  current={sortKey}
                  dir={sortDir}
                  onSort={handleSort}
                  className="w-[90px]"
                />
                <SortTh
                  label="Unit"
                  sortKey="unitOfMeasure"
                  current={sortKey}
                  dir={sortDir}
                  onSort={handleSort}
                  className="w-[80px]"
                />
                <SortTh
                  label="Status"
                  sortKey="status"
                  current={sortKey}
                  dir={sortDir}
                  onSort={handleSort}
                  className="w-[130px]"
                />
                <th className="w-[80px] px-4 py-2.5 text-left font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  View
                </th>
              </tr>
            </thead>
            <tbody>
              {matLoading ? (
                <TableSkeleton />
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <div
                      className="flex flex-col items-center justify-center py-16 text-center"
                      data-ocid="empty-state-materials"
                    >
                      <Package className="mb-3 h-8 w-8 text-muted-foreground/40" />
                      <p className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                        {search
                          ? "No materials match your search"
                          : "No materials in stock"}
                      </p>
                      {search ? (
                        <button
                          type="button"
                          onClick={() => updateSearch("")}
                          className="mt-3 text-xs text-accent underline-offset-2 hover:underline"
                        >
                          Clear filter
                        </button>
                      ) : (
                        <p className="mt-2 text-xs text-muted-foreground">
                          Load sample data or receive materials to get started
                        </p>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((mat, i) => (
                  <tr
                    key={mat.sku}
                    onClick={() => setSelectedMaterial(mat)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setSelectedMaterial(mat)
                    }
                    tabIndex={0}
                    className={cn(
                      "cursor-pointer border-b border-border transition-colors duration-150 hover:bg-accent/5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent",
                      i % 2 === 0 ? "bg-card/40" : "bg-background",
                    )}
                    data-ocid={`row-material-${mat.sku}`}
                  >
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-xs font-semibold tracking-wider text-accent">
                        {mat.sku}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-sm text-foreground">
                        {mat.name}
                      </span>
                      {mat.description && (
                        <p className="mt-0.5 line-clamp-1 text-[11px] text-muted-foreground">
                          {mat.description}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="inventory-mono text-foreground">
                        {mat.quantity.toString()}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="font-mono text-xs uppercase text-muted-foreground">
                        {mat.unitOfMeasure}
                      </span>
                    </td>
                    <td className="px-4 py-2.5">
                      <MaterialStatusBadge status={mat.status} />
                    </td>
                    <td className="px-4 py-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMaterial(mat);
                        }}
                        className="rounded-sm border border-border bg-background px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground transition-smooth hover:border-accent hover:text-accent"
                        data-ocid={`btn-view-${mat.sku}`}
                        aria-label={`View details for ${mat.name}`}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over panel */}
      {selectedMaterial && (
        <MaterialPanel
          material={selectedMaterial}
          onClose={() => setSelectedMaterial(null)}
        />
      )}
    </div>
  );
}
