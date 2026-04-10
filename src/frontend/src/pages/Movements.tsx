import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQRScanner } from "@caffeineai/qr-code";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  MoveRight,
  Plus,
  Scan,
  SwitchCamera,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMemo } from "react";
import { ErrorAlert } from "../components/ErrorBoundary";
import { PageLoader } from "../components/LoadingSpinner";
import { MovementTypeBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import {
  MovementType,
  useMaterials,
  useMovements,
  useRecordMovement,
  useZones,
} from "../hooks/useBackend";
import { nanoid } from "../lib/uid";
import type { Movement } from "../types/warehouse";

// ─── Constants ────────────────────────────────────────────────────────────────
const PAGE_SIZE = 50;

const MOVEMENT_TYPE_OPTIONS = [
  { value: MovementType.receiving, label: "Receiving" },
  { value: MovementType.transfer, label: "Transfer" },
  { value: MovementType.pick, label: "Pick" },
  { value: MovementType.adjustment, label: "Adjustment" },
  { value: MovementType.damage, label: "Damage" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleString(undefined, {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function exportToCsv(rows: Movement[]) {
  const header = [
    "Timestamp",
    "Part No.",
    "Material Name",
    "From Location",
    "To Location",
    "Qty",
    "Type",
    "DN / Reason",
    "Person",
  ];
  const lines = rows.map((m) => [
    formatTimestamp(m.timestamp),
    m.materialSku,
    "",
    m.fromLocation ?? "",
    m.toLocation ?? "",
    m.qty.toString(),
    m.movementType,
    m.reasonCode ?? "",
    m.user ?? "",
  ]);
  const csv = [header, ...lines]
    .map((row) =>
      row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `movements-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── QR Scanner Modal ─────────────────────────────────────────────────────────
type ScanTarget = "partNo" | "dnNo";

interface QRScannerModalProps {
  open: boolean;
  target: ScanTarget | null;
  onScanned: (target: ScanTarget, value: string) => void;
  onClose: () => void;
}

function QRScannerModal({
  open,
  target,
  onScanned,
  onClose,
}: QRScannerModalProps) {
  const {
    qrResults,
    isScanning,
    isActive,
    isSupported,
    error,
    isLoading,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    clearResults,
    videoRef,
    canvasRef,
  } = useQRScanner({
    facingMode: "environment",
    scanInterval: 100,
    maxResults: 3,
  });

  const handledRef = useRef<string | null>(null);

  // Start scanning when modal opens
  useEffect(() => {
    if (open) {
      handledRef.current = null;
      clearResults();
      startScanning();
    }
    return () => {
      stopScanning();
    };
  }, [open, clearResults, startScanning, stopScanning]);

  // Handle first new result
  useEffect(() => {
    if (!open || !target || qrResults.length === 0) return;
    const latest = qrResults[0];
    if (handledRef.current === latest.data + latest.timestamp) return;
    handledRef.current = latest.data + latest.timestamp;
    onScanned(target, latest.data);
  }, [qrResults, open, target, onScanned]);

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const fieldLabel = target === "partNo" ? "Part No." : "DN No.";

  if (!open) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-sm p-0 overflow-hidden gap-0"
        data-ocid="qr-scanner-modal"
      >
        <DialogHeader className="px-4 pt-4 pb-3 border-b border-border bg-card">
          <DialogTitle className="font-display tracking-tight flex items-center gap-2 text-sm">
            <Scan className="h-4 w-4 text-accent" />
            Scan {fieldLabel}
          </DialogTitle>
        </DialogHeader>

        {/* Camera viewport */}
        <div
          className="relative w-full bg-black"
          style={{ aspectRatio: "4/3" }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
            muted
            autoPlay
          />
          <canvas ref={canvasRef} className="hidden" />

          {/* Scan guide overlay */}
          {isActive && !error && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 relative">
                {/* Corner brackets */}
                <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl" />
                <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr" />
                <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl" />
                <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br" />
              </div>
            </div>
          )}

          {/* Loading overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60">
              <p className="font-mono text-xs text-accent animate-pulse">
                Initializing camera…
              </p>
            </div>
          )}

          {/* Error overlay */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 gap-3 px-6">
              <AlertTriangle className="h-8 w-8 text-destructive" />
              <p className="font-mono text-xs text-center text-foreground/80">
                {error.message}
              </p>
            </div>
          )}

          {/* Not supported */}
          {isSupported === false && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80">
              <p className="font-mono text-xs text-muted-foreground text-center px-4">
                Camera not supported on this device
              </p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="px-4 py-3 bg-card border-t border-border flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            {isScanning
              ? "Scanning…"
              : isLoading
                ? "Starting…"
                : error
                  ? "Camera error"
                  : "Ready"}
          </p>
          <div className="flex items-center gap-2">
            {isMobile && isActive && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={switchCamera}
                disabled={isLoading}
                className="h-7 w-7 p-0"
                aria-label="Switch camera"
                data-ocid="qr-switch-camera"
              >
                <SwitchCamera className="h-3.5 w-3.5" />
              </Button>
            )}
            {!isActive && canStartScanning && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={startScanning}
                disabled={isLoading}
                className="h-7 gap-1.5 font-mono text-xs"
                data-ocid="qr-start-btn"
              >
                <Scan className="h-3.5 w-3.5" />
                Start
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              className="h-7 w-7 p-0"
              aria-label="Close scanner"
              data-ocid="qr-close-btn"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Scan Field ───────────────────────────────────────────────────────────────
interface ScanFieldProps {
  id: string;
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onScanClick: () => void;
  isScanning: boolean;
  flashKey: number;
  dataOcidInput: string;
  dataOcidScan: string;
  list?: string;
}

function ScanField({
  id,
  label,
  required,
  placeholder,
  value,
  onChange,
  onScanClick,
  isScanning,
  flashKey,
  dataOcidInput,
  dataOcidScan,
  list,
}: ScanFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <div className="flex items-center gap-1.5">
        <Input
          id={id}
          key={`flash-${flashKey}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`font-mono text-xs flex-1 min-w-0 ${flashKey > 0 ? "scan-flash" : ""}`}
          data-ocid={dataOcidInput}
          list={list}
          autoComplete="off"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onScanClick}
          disabled={isScanning}
          className="h-9 w-9 p-0 shrink-0 border-accent/40 text-accent hover:bg-accent/10 hover:text-accent disabled:opacity-40"
          aria-label={`Scan ${label}`}
          data-ocid={dataOcidScan}
        >
          <Scan className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ─── Filter Bar ───────────────────────────────────────────────────────────────
interface FilterBarProps {
  typeFilter: "all" | MovementType;
  onTypeChange: (v: "all" | MovementType) => void;
  skuFilter: string;
  onSkuChange: (v: string) => void;
  zoneFilter: string;
  onZoneChange: (v: string) => void;
  dateFrom: string;
  onDateFromChange: (v: string) => void;
  dateTo: string;
  onDateToChange: (v: string) => void;
  zones: string[];
  totalFiltered: number;
  onExport: () => void;
}

function FilterBar({
  typeFilter,
  onTypeChange,
  skuFilter,
  onSkuChange,
  zoneFilter,
  onZoneChange,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  zones,
  totalFiltered,
  onExport,
}: FilterBarProps) {
  return (
    <div
      className="rounded border border-border bg-card p-3 space-y-3"
      data-ocid="movement-filters"
    >
      {/* Row 1: type pills + SKU search + export */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <div className="flex gap-1 flex-wrap">
            {(["all", ...Object.values(MovementType)] as const).map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => onTypeChange(t)}
                className={`px-2.5 py-1 rounded font-mono text-[10px] font-semibold uppercase tracking-wider transition-smooth ${
                  typeFilter === t
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`type-filter-${t}`}
              >
                {t === "all" ? "All" : t}
              </button>
            ))}
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">
            {totalFiltered.toLocaleString()} records
          </span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onExport}
            className="h-7 text-xs font-mono gap-1.5"
            data-ocid="export-csv-btn"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>
      {/* Row 2: secondary filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Input
          placeholder="SKU / Part No."
          value={skuFilter}
          onChange={(e) => onSkuChange(e.target.value)}
          className="h-7 w-36 font-mono text-xs"
          data-ocid="sku-filter-input"
        />
        <Select value={zoneFilter} onValueChange={onZoneChange}>
          <SelectTrigger
            className="h-7 w-36 font-mono text-xs"
            data-ocid="zone-filter-select"
          >
            <SelectValue placeholder="All Zones" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all" className="font-mono text-xs">
              All Zones
            </SelectItem>
            {zones.map((z) => (
              <SelectItem key={z} value={z} className="font-mono text-xs">
                {z}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            From
          </span>
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => onDateFromChange(e.target.value)}
            className="h-7 w-36 font-mono text-xs"
            data-ocid="date-from-input"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">
            To
          </span>
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => onDateToChange(e.target.value)}
            className="h-7 w-36 font-mono text-xs"
            data-ocid="date-to-input"
          />
        </div>
      </div>
    </div>
  );
}

// ─── Movements Table ──────────────────────────────────────────────────────────
interface MovementsTableProps {
  rows: Movement[];
}

function MovementsTable({ rows }: MovementsTableProps) {
  if (rows.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-3 rounded border border-border bg-card"
        data-ocid="movements-empty"
      >
        <MoveRight className="h-10 w-10 text-muted-foreground/25" />
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          No movements match the current filters
        </p>
      </div>
    );
  }

  const cols = [
    { key: "ts", label: "Timestamp", cls: "w-32" },
    { key: "sku", label: "Part No.", cls: "w-28" },
    { key: "name", label: "Material Name", cls: "" },
    { key: "from", label: "From Location", cls: "w-32" },
    { key: "to", label: "To Location", cls: "w-32" },
    { key: "qty", label: "Qty", cls: "w-16 text-right" },
    { key: "type", label: "Type", cls: "w-28" },
    { key: "dn", label: "DN / Reason", cls: "w-32" },
    { key: "person", label: "Person", cls: "w-28" },
  ];

  return (
    <div
      className="rounded border border-border bg-card overflow-hidden"
      data-ocid="movements-table"
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 sticky top-0">
              {cols.map((c) => (
                <th
                  key={c.key}
                  className={`px-3 py-2.5 text-left font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground ${c.cls}`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((m, i) => (
              <tr
                key={m.id}
                className={`border-b border-border last:border-0 hover:bg-accent/5 transition-colors ${
                  i % 2 === 0 ? "" : "bg-muted/5"
                }`}
                data-ocid={`movement-row-${m.id}`}
              >
                <td className="px-3 py-2.5 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                  {formatTimestamp(m.timestamp)}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-foreground font-semibold whitespace-nowrap">
                  {m.materialSku}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[180px]">
                  {m.materialSku}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-muted-foreground whitespace-nowrap">
                  {m.fromLocation || "—"}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-foreground whitespace-nowrap">
                  {m.toLocation || "—"}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-right text-foreground font-bold tabular-nums">
                  {m.qty.toString()}
                </td>
                <td className="px-3 py-2.5">
                  <MovementTypeBadge type={m.movementType} />
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[120px]">
                  {m.reasonCode || "—"}
                </td>
                <td className="px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[100px]">
                  {m.user || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPrev: () => void;
  onNext: () => void;
}

function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPrev,
  onNext,
}: PaginationProps) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <div
      className="flex items-center justify-between py-2"
      data-ocid="movements-pagination"
    >
      <span className="font-mono text-[10px] text-muted-foreground">
        {totalItems === 0
          ? "No records"
          : `Showing ${start}–${end} of ${totalItems.toLocaleString()}`}
      </span>
      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={onPrev}
          className="h-7 w-7 p-0"
          aria-label="Previous page"
          data-ocid="pagination-prev"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </Button>
        <span className="font-mono text-[10px] text-muted-foreground px-2 tabular-nums">
          {page} / {totalPages || 1}
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={onNext}
          className="h-7 w-7 p-0"
          aria-label="Next page"
          data-ocid="pagination-next"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

// ─── Record Movement Dialog ───────────────────────────────────────────────────
interface RecordDialogProps {
  open: boolean;
  onClose: () => void;
  skuOptions: string[];
  principalId: string | null;
  onSubmit: (form: RecordForm) => Promise<void>;
  isPending: boolean;
}

interface RecordForm {
  partNo: string;
  dnNo: string;
  fromLocation: string;
  toLocation: string;
  qty: string;
  movementType: MovementType;
  personName: string;
}

const EMPTY_FORM: RecordForm = {
  partNo: "",
  dnNo: "",
  fromLocation: "",
  toLocation: "",
  qty: "",
  movementType: MovementType.transfer,
  personName: "",
};

function RecordMovementDialog({
  open,
  onClose,
  skuOptions,
  onSubmit,
  isPending,
}: RecordDialogProps) {
  const [form, setForm] = useState<RecordForm>(EMPTY_FORM);
  const [scanTarget, setScanTarget] = useState<ScanTarget | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  // Flash keys increment to re-trigger the CSS animation
  const [partNoFlash, setPartNoFlash] = useState(0);
  const [dnNoFlash, setDnNoFlash] = useState(0);

  const handleClose = () => {
    setForm(EMPTY_FORM);
    setScannerOpen(false);
    setScanTarget(null);
    onClose();
  };

  const handleSubmit = async () => {
    await onSubmit(form);
    setForm(EMPTY_FORM);
  };

  const openScanner = (target: ScanTarget) => {
    setScanTarget(target);
    setScannerOpen(true);
  };

  const handleScanned = useCallback((target: ScanTarget, value: string) => {
    setScannerOpen(false);
    setScanTarget(null);
    setForm((f) => ({ ...f, [target]: value }));
    if (target === "partNo") setPartNoFlash((k) => k + 1);
    if (target === "dnNo") setDnNoFlash((k) => k + 1);
  }, []);

  const isValid = form.partNo.trim() && form.qty && Number(form.qty) > 0;

  return (
    <>
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent
          className="sm:max-w-lg"
          data-ocid="record-movement-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display tracking-tight">
              Record Material Movement
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            {/* Part No — with scan button */}
            <ScanField
              id="mv-part-no"
              label="Part No."
              required
              placeholder="e.g. #825872"
              value={form.partNo}
              onChange={(v) => setForm((f) => ({ ...f, partNo: v }))}
              onScanClick={() => openScanner("partNo")}
              isScanning={scannerOpen && scanTarget === "partNo"}
              flashKey={partNoFlash}
              dataOcidInput="mv-part-no-input"
              dataOcidScan="mv-part-no-scan"
              list="sku-list"
            />
            <datalist id="sku-list">
              {skuOptions.map((sku) => (
                <option key={sku} value={sku} />
              ))}
            </datalist>

            {/* DN No — with scan button */}
            <ScanField
              id="mv-dn-no"
              label="DN No."
              placeholder="e.g. DN-2024-001"
              value={form.dnNo}
              onChange={(v) => setForm((f) => ({ ...f, dnNo: v }))}
              onScanClick={() => openScanner("dnNo")}
              isScanning={scannerOpen && scanTarget === "dnNo"}
              flashKey={dnNoFlash}
              dataOcidInput="mv-dn-no-input"
              dataOcidScan="mv-dn-no-scan"
            />

            <div className="space-y-1.5">
              <Label htmlFor="mv-from">From Location</Label>
              <Input
                id="mv-from"
                placeholder="e.g. Zone-A / BIN-101"
                value={form.fromLocation}
                onChange={(e) =>
                  setForm((f) => ({ ...f, fromLocation: e.target.value }))
                }
                className="font-mono text-xs"
                data-ocid="mv-from-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mv-to">New Location (To)</Label>
              <Input
                id="mv-to"
                placeholder="e.g. Zone-B / BIN-202"
                value={form.toLocation}
                onChange={(e) =>
                  setForm((f) => ({ ...f, toLocation: e.target.value }))
                }
                className="font-mono text-xs"
                data-ocid="mv-to-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mv-qty">
                Qty Removed <span className="text-destructive">*</span>
              </Label>
              <Input
                id="mv-qty"
                type="number"
                min="1"
                placeholder="0"
                value={form.qty}
                onChange={(e) =>
                  setForm((f) => ({ ...f, qty: e.target.value }))
                }
                className="font-mono text-xs"
                data-ocid="mv-qty-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mv-type">Movement Type</Label>
              <Select
                value={form.movementType}
                onValueChange={(v) =>
                  setForm((f) => ({ ...f, movementType: v as MovementType }))
                }
              >
                <SelectTrigger
                  id="mv-type"
                  className="font-mono text-xs"
                  data-ocid="mv-type-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOVEMENT_TYPE_OPTIONS.map((o) => (
                    <SelectItem
                      key={o.value}
                      value={o.value}
                      className="font-mono text-xs"
                    >
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="mv-person">Person Name</Label>
              <Input
                id="mv-person"
                placeholder="Operator name"
                value={form.personName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, personName: e.target.value }))
                }
                data-ocid="mv-person-input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isPending || !isValid}
              data-ocid="record-movement-submit"
            >
              {isPending ? "Recording…" : "Record Movement"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* QR Scanner — rendered outside the form dialog */}
      <QRScannerModal
        open={scannerOpen}
        target={scanTarget}
        onScanned={handleScanned}
        onClose={() => {
          setScannerOpen(false);
          setScanTarget(null);
        }}
      />
    </>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Movements() {
  const { data: movements = [], isLoading, error } = useMovements();
  const { data: materials = [] } = useMaterials();
  const { data: zones = [] } = useZones();
  const recordMovement = useRecordMovement();
  const { principalId } = useAuth();

  const [showDialog, setShowDialog] = useState(false);
  const [typeFilter, setTypeFilter] = useState<"all" | MovementType>("all");
  const [skuFilter, setSkuFilter] = useState("");
  const [zoneFilter, setZoneFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);

  // Build zone list from zone data + infer from movement locations
  const zoneNames = useMemo(() => {
    const fromZones = zones.map((z) => z.name);
    const locationZones = movements
      .flatMap((m) => [m.fromLocation, m.toLocation])
      .filter(Boolean)
      .map((loc) => loc.split("/")[0].trim())
      .filter(Boolean);
    return Array.from(new Set([...fromZones, ...locationZones])).sort();
  }, [zones, movements]);

  // Filter pipeline
  const filtered = useMemo(() => {
    const fromMs = dateFrom ? new Date(dateFrom).getTime() : null;
    const toMs = dateTo ? new Date(`${dateTo}T23:59:59`).getTime() : null;

    return movements
      .filter((m) =>
        typeFilter === "all" ? true : m.movementType === typeFilter,
      )
      .filter((m) =>
        skuFilter
          ? m.materialSku.toLowerCase().includes(skuFilter.toLowerCase())
          : true,
      )
      .filter((m) => {
        if (zoneFilter === "all") return true;
        const fromZone = (m.fromLocation ?? "").split("/")[0].trim();
        const toZone = (m.toLocation ?? "").split("/")[0].trim();
        return fromZone === zoneFilter || toZone === zoneFilter;
      })
      .filter((m) => {
        const ms = Number(m.timestamp / 1_000_000n);
        if (fromMs !== null && ms < fromMs) return false;
        if (toMs !== null && ms > toMs) return false;
        return true;
      })
      .sort((a, b) => Number(b.timestamp - a.timestamp));
  }, [movements, typeFilter, skuFilter, zoneFilter, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  // Reset to page 1 when filters change
  const handleTypeChange = (v: "all" | MovementType) => {
    setTypeFilter(v);
    setPage(1);
  };
  const handleSkuChange = (v: string) => {
    setSkuFilter(v);
    setPage(1);
  };
  const handleZoneChange = (v: string) => {
    setZoneFilter(v);
    setPage(1);
  };
  const handleDateFromChange = (v: string) => {
    setDateFrom(v);
    setPage(1);
  };
  const handleDateToChange = (v: string) => {
    setDateTo(v);
    setPage(1);
  };

  const handleRecord = async (form: RecordForm) => {
    await recordMovement.mutateAsync({
      id: nanoid(),
      materialSku: form.partNo.trim(),
      fromLocation: form.fromLocation.trim(),
      toLocation: form.toLocation.trim(),
      qty: BigInt(form.qty),
      movementType: form.movementType,
      reasonCode: form.dnNo.trim(),
      user: form.personName.trim() || principalId?.slice(0, 12) || "unknown",
    });
    setShowDialog(false);
  };

  const skuOptions = materials.map((m) => m.sku);

  return (
    <div className="p-4 md:p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-foreground tracking-tight">
            Movement Log
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">
            Complete audit trail · Part No · DN No · Location · Person · Qty
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setShowDialog(true)}
          className="gap-1.5"
          data-ocid="record-movement-btn"
        >
          <Plus className="h-4 w-4" />
          Record Movement
        </Button>
      </div>

      {isLoading && <PageLoader />}
      {error instanceof Error && <ErrorAlert error={error} />}

      {/* Filters */}
      <FilterBar
        typeFilter={typeFilter}
        onTypeChange={handleTypeChange}
        skuFilter={skuFilter}
        onSkuChange={handleSkuChange}
        zoneFilter={zoneFilter}
        onZoneChange={handleZoneChange}
        dateFrom={dateFrom}
        onDateFromChange={handleDateFromChange}
        dateTo={dateTo}
        onDateToChange={handleDateToChange}
        zones={zoneNames}
        totalFiltered={filtered.length}
        onExport={() => exportToCsv(filtered)}
      />

      {/* Table */}
      <MovementsTable rows={pageRows} />

      {/* Pagination */}
      <Pagination
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        onPrev={() => setPage((p) => Math.max(1, p - 1))}
        onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
      />

      {/* Record Movement Dialog */}
      <RecordMovementDialog
        open={showDialog}
        onClose={() => setShowDialog(false)}
        skuOptions={skuOptions}
        principalId={principalId}
        onSubmit={handleRecord}
        isPending={recordMovement.isPending}
      />
    </div>
  );
}
