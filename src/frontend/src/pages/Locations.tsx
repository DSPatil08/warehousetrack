import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import {
  useBins,
  useBinsByZone,
  useCreateBin,
  useCreateZone,
  useZones,
} from "@/hooks/useBackend";
import type { BinView, ZoneView } from "@/types/warehouse";
import {
  AlertTriangle,
  Archive,
  ChevronDown,
  ChevronRight,
  Layers,
  Loader2,
  MapPin,
  Package,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { nanoid } from "../lib/uid";

// ─── Occupancy helpers ────────────────────────────────────────────────────────
function calcPct(current: bigint, capacity: bigint): number {
  if (capacity === 0n) return 0;
  return Math.min(100, Math.round((Number(current) / Number(capacity)) * 100));
}

function barColor(pct: number) {
  if (pct >= 90) return "bg-destructive";
  if (pct >= 70) return "bg-yellow-500";
  return "bg-green-500";
}

function badgeClass(pct: number) {
  if (pct >= 90)
    return "bg-destructive/20 text-destructive border border-destructive/30 text-[10px] px-1.5 py-0.5 rounded font-semibold";
  if (pct >= 70)
    return "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-[10px] px-1.5 py-0.5 rounded font-semibold";
  return "bg-green-500/20 text-green-400 border border-green-500/30 text-[10px] px-1.5 py-0.5 rounded font-semibold";
}

// ─── Occupancy Bar ────────────────────────────────────────────────────────────
function OccupancyBar({
  current,
  capacity,
}: {
  current: bigint;
  capacity: bigint;
}) {
  const pct = calcPct(current, capacity);
  return (
    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-500 ${barColor(pct)}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

// ─── Bin Grid Row ─────────────────────────────────────────────────────────────
function BinRow({ bin }: { bin: BinView }) {
  const pct = calcPct(bin.currentItems, bin.capacity);
  return (
    <div
      data-ocid="bin-row"
      className="flex items-center gap-3 px-3 py-2.5 rounded border border-border/40 bg-background hover:bg-muted/20 transition-colors"
    >
      <Package size={13} className="text-muted-foreground/60 shrink-0" />
      <span className="font-mono text-xs font-bold text-foreground w-24 truncate">
        {bin.code}
      </span>
      <div className="flex-1 min-w-0">
        <OccupancyBar current={bin.currentItems} capacity={bin.capacity} />
      </div>
      <span className="text-xs text-muted-foreground w-28 text-right shrink-0">
        {Number(bin.currentItems).toLocaleString()} /{" "}
        {Number(bin.capacity).toLocaleString()}
      </span>
      <span className={`shrink-0 ${badgeClass(pct)}`}>{pct}%</span>
    </div>
  );
}

// ─── Add Bin inline form ──────────────────────────────────────────────────────
function AddBinForm({
  zoneId,
  onClose,
}: {
  zoneId: string;
  onClose: () => void;
}) {
  const [code, setCode] = useState("");
  const [capacity, setCapacity] = useState("");
  const [saving, setSaving] = useState(false);
  const createBin = useCreateBin();

  const handleSubmit = async () => {
    if (!code.trim()) {
      toast.error("Bin code is required");
      return;
    }
    const cap = Number.parseInt(capacity, 10);
    if (!cap || cap <= 0) {
      toast.error("Valid capacity required");
      return;
    }
    setSaving(true);
    try {
      await createBin.mutateAsync({
        id: nanoid(8),
        code: code.trim().toUpperCase(),
        zoneId,
        capacity: BigInt(cap),
      });
      toast.success(`Bin ${code.toUpperCase()} created`);
      onClose();
    } catch {
      toast.error("Failed to create bin");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mt-3 p-4 rounded border border-border/60 bg-background space-y-3">
      <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
        New Bin
      </p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label
            htmlFor={`bin-code-${zoneId}`}
            className="text-xs text-muted-foreground"
          >
            Bin Code
          </Label>
          <Input
            id={`bin-code-${zoneId}`}
            data-ocid="bin-code-input"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="A-01-01"
            className="h-8 text-sm font-mono"
          />
        </div>
        <div className="space-y-1.5">
          <Label
            htmlFor={`bin-cap-${zoneId}`}
            className="text-xs text-muted-foreground"
          >
            Capacity (units)
          </Label>
          <Input
            id={`bin-cap-${zoneId}`}
            data-ocid="bin-capacity-input"
            type="number"
            min="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="500"
            className="h-8 text-sm"
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          data-ocid="bin-submit"
          onClick={handleSubmit}
          disabled={saving}
          className="h-8 text-xs"
        >
          {saving && <Loader2 size={12} className="animate-spin mr-1" />}
          Create Bin
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="bin-cancel"
          onClick={onClose}
          className="h-8 text-xs"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}

// ─── Zone Card ────────────────────────────────────────────────────────────────
function ZoneCard({
  zone,
  isAdmin,
}: {
  zone: ZoneView;
  isAdmin: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [addingBin, setAddingBin] = useState(false);

  const { data: bins = [], isLoading: binsLoading } = useBinsByZone(zone.id);

  const totalItems = bins.reduce((s, b) => s + b.currentItems, 0n);
  const totalCapacity = bins.reduce((s, b) => s + b.capacity, 0n);
  const zonePct = calcPct(totalItems, totalCapacity);

  return (
    <Card
      data-ocid="zone-card"
      className="bg-card border border-border overflow-hidden"
    >
      {/* Header row — always visible */}
      <button
        type="button"
        data-ocid="zone-expand-toggle"
        onClick={() => setExpanded((v) => !v)}
        className="w-full text-left px-5 py-4 hover:bg-muted/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-accent/10 border border-border shrink-0">
            <Layers size={15} className="text-accent" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-display font-semibold text-sm text-foreground">
                {zone.name}
              </span>
              <span className={badgeClass(zonePct)}>{zonePct}%</span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
              {zone.description}
            </p>
          </div>

          {/* Desktop meta */}
          <div className="hidden sm:flex items-center gap-6 shrink-0">
            <div className="text-right">
              <p className="font-mono text-xs font-semibold text-foreground">
                {bins.length}{" "}
                <span className="text-muted-foreground font-normal">bins</span>
              </p>
              <p className="text-[10px] text-muted-foreground">
                cap {Number(zone.capacityLimit).toLocaleString()}
              </p>
            </div>
            <div className="w-28 space-y-1">
              <OccupancyBar current={totalItems} capacity={totalCapacity} />
              <p className="text-[10px] text-muted-foreground text-right">
                {Number(totalItems).toLocaleString()} /{" "}
                {Number(totalCapacity).toLocaleString()}
              </p>
            </div>
          </div>

          {expanded ? (
            <ChevronDown size={16} className="text-muted-foreground shrink-0" />
          ) : (
            <ChevronRight
              size={16}
              className="text-muted-foreground shrink-0"
            />
          )}
        </div>

        {/* Mobile bar */}
        <div className="mt-3 sm:hidden space-y-1">
          <OccupancyBar current={totalItems} capacity={totalCapacity} />
          <p className="text-[10px] text-muted-foreground">
            {Number(totalItems).toLocaleString()} /{" "}
            {Number(totalCapacity).toLocaleString()} · {bins.length} bins
          </p>
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="border-t border-border bg-muted/10 px-5 py-4 space-y-3">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            Bins ({bins.length})
          </p>

          {binsLoading ? (
            <div className="space-y-2">
              {["sk1", "sk2", "sk3"].map((sk) => (
                <Skeleton key={sk} className="h-11 w-full" />
              ))}
            </div>
          ) : bins.length === 0 ? (
            <div
              data-ocid="zone-bins-empty"
              className="flex flex-col items-center py-8 gap-2 text-center"
            >
              <Archive size={24} className="text-muted-foreground/30" />
              <p className="text-xs text-muted-foreground">
                No bins in this zone yet.
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {bins.map((bin) => (
                <BinRow key={bin.id} bin={bin} />
              ))}
            </div>
          )}

          {isAdmin && (
            <div className="pt-1">
              {addingBin ? (
                <AddBinForm
                  zoneId={zone.id}
                  onClose={() => setAddingBin(false)}
                />
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  data-ocid="add-bin-trigger"
                  onClick={() => setAddingBin(true)}
                  className="gap-1.5 text-xs h-8"
                >
                  <Plus size={12} />
                  Add Bin
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// ─── Create Zone Dialog ───────────────────────────────────────────────────────
function CreateZoneDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [capacity, setCapacity] = useState("");
  const [saving, setSaving] = useState(false);
  const createZone = useCreateZone();

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast.error("Zone name is required");
      return;
    }
    const cap = Number.parseInt(capacity, 10);
    if (!cap || cap <= 0) {
      toast.error("Valid capacity is required");
      return;
    }
    setSaving(true);
    try {
      await createZone.mutateAsync({
        id: nanoid(8),
        name: name.trim(),
        description: description.trim(),
        capacityLimit: BigInt(cap),
      });
      toast.success(`Zone "${name}" created`);
      setName("");
      setDescription("");
      setCapacity("");
      onClose();
    } catch {
      toast.error("Failed to create zone");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="sm:max-w-md bg-card border-border"
        data-ocid="create-zone-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <MapPin size={17} className="text-accent" />
            Create Zone
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label
              htmlFor="zone-name"
              className="text-[10px] text-muted-foreground uppercase tracking-widest"
            >
              Zone Name *
            </Label>
            <Input
              id="zone-name"
              data-ocid="zone-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Receiving Bay A"
              autoFocus
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="zone-desc"
              className="text-[10px] text-muted-foreground uppercase tracking-widest"
            >
              Description
            </Label>
            <Textarea
              id="zone-desc"
              data-ocid="zone-desc-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Purpose or location notes"
              rows={2}
              className="resize-none"
            />
          </div>
          <div className="space-y-1.5">
            <Label
              htmlFor="zone-cap"
              className="text-[10px] text-muted-foreground uppercase tracking-widest"
            >
              Capacity Limit (units) *
            </Label>
            <Input
              id="zone-cap"
              data-ocid="zone-cap-input"
              type="number"
              min="1"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="5000"
              className="font-mono"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="zone-dialog-cancel"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            data-ocid="zone-dialog-submit"
          >
            {saving && <Loader2 size={13} className="animate-spin mr-1.5" />}
            Create Zone
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Locations() {
  const [showCreateZone, setShowCreateZone] = useState(false);
  const { data: zones = [], isLoading: zonesLoading, isError } = useZones();
  const { data: allBins = [], isLoading: binsLoading } = useBins();
  const { isAuthenticated } = useAuth();
  const isAdmin = isAuthenticated;

  const isLoading = zonesLoading || binsLoading;

  // Compute aggregate stats from all bins
  const criticalBins = allBins.filter(
    (b) => calcPct(b.currentItems, b.capacity) >= 90,
  ).length;
  const availBins = allBins.filter(
    (b) => calcPct(b.currentItems, b.capacity) < 70,
  ).length;

  return (
    <div className="min-h-full bg-background">
      {/* Page header */}
      <div className="header-section px-6 py-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-accent" />
            <div>
              <h1 className="font-display font-bold text-base text-foreground leading-tight">
                Locations
              </h1>
              <p className="text-[11px] text-muted-foreground">
                Zones &amp; bin management · occupancy tracking
              </p>
            </div>
          </div>
          {isAdmin && (
            <Button
              type="button"
              data-ocid="create-zone-trigger"
              onClick={() => setShowCreateZone(true)}
              size="sm"
              className="gap-1.5 shrink-0"
            >
              <Plus size={14} />
              New Zone
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6 space-y-5">
        {/* Loading */}
        {isLoading && (
          <div className="space-y-3">
            {["lsk1", "lsk2", "lsk3"].map((sk) => (
              <Skeleton key={sk} className="h-20 w-full rounded" />
            ))}
          </div>
        )}

        {/* Error */}
        {!isLoading && isError && (
          <div
            data-ocid="locations-error"
            className="flex flex-col items-center py-16 gap-3 text-center"
          >
            <AlertTriangle size={32} className="text-destructive/60" />
            <p className="text-sm font-medium text-foreground">
              Failed to load zones
            </p>
            <p className="text-xs text-muted-foreground">
              Check your connection and try again.
            </p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && zones.length === 0 && (
          <div
            data-ocid="locations-empty-state"
            className="flex flex-col items-center py-20 gap-4 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-muted/20 flex items-center justify-center border border-border">
              <MapPin size={24} className="text-muted-foreground/40" />
            </div>
            <div className="space-y-1">
              <p className="font-display font-semibold text-foreground">
                No zones configured
              </p>
              <p className="text-xs text-muted-foreground max-w-xs">
                Zones define your warehouse floor layout. Each zone contains
                bins that hold inventory.
              </p>
            </div>
            {isAdmin && (
              <Button
                type="button"
                data-ocid="empty-create-zone"
                onClick={() => setShowCreateZone(true)}
                className="gap-2 mt-1"
              >
                <Plus size={14} />
                Create First Zone
              </Button>
            )}
          </div>
        )}

        {/* Summary + zone list */}
        {!isLoading && !isError && zones.length > 0 && (
          <>
            {/* Summary bar */}
            <div
              data-ocid="zones-summary-bar"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {[
                {
                  icon: Layers,
                  label: "Zones",
                  value: zones.length,
                  color: "text-accent",
                },
                {
                  icon: Archive,
                  label: "Total Bins",
                  value: allBins.length,
                  color: "text-foreground",
                },
                {
                  icon: AlertTriangle,
                  label: "Critical (≥90%)",
                  value: criticalBins,
                  color: "text-destructive",
                },
                {
                  icon: Package,
                  label: "Available (<70%)",
                  value: availBins,
                  color: "text-green-400",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-border bg-card px-4 py-3 flex items-center gap-3"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded bg-muted shrink-0">
                    <stat.icon size={15} className={stat.color} />
                  </div>
                  <div>
                    <p
                      className={`font-mono text-lg font-bold leading-none ${stat.color}`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Occupancy legend */}
            <div className="flex items-center gap-4 px-1">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Occupancy:
              </span>
              {[
                { color: "bg-green-500", label: "Available (<70%)" },
                { color: "bg-yellow-500", label: "Near Full (70–90%)" },
                { color: "bg-destructive", label: "Critical (≥90%)" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className="text-[10px] text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Zone cards */}
            <div data-ocid="zones-grid" className="space-y-2.5">
              {zones.map((zone) => (
                <ZoneCard key={zone.id} zone={zone} isAdmin={isAdmin} />
              ))}
            </div>
          </>
        )}
      </div>

      <CreateZoneDialog
        open={showCreateZone}
        onClose={() => setShowCreateZone(false)}
      />
    </div>
  );
}
