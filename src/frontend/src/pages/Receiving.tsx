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
import { Skeleton } from "@/components/ui/skeleton";
import { useQRScanner } from "@caffeineai/qr-code";
import {
  AlertCircle,
  Camera,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FlipHorizontal,
  PackageCheck,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type React from "react";
import type {
  BinView,
  ReceiptLineItemView,
  ReceiptView,
} from "../backend.d.ts";
import { PageLoader } from "../components/LoadingSpinner";
import { ReceiptStatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import {
  ReceiptStatus,
  useAddReceiptLineItem,
  useBins,
  useCompleteReceipt,
  useCreateReceipt,
  useReceipts,
  useUpdateReceiptLineItem,
} from "../hooks/useBackend";
import { nanoid } from "../lib/uid";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

// ─── QR Scanner Modal ─────────────────────────────────────────────────────────

interface QRScanModalProps {
  open: boolean;
  fieldLabel: React.ReactNode;
  onScan: (value: string) => void;
  onClose: () => void;
}

function QRScanModal({ open, fieldLabel, onScan, onClose }: QRScanModalProps) {
  const [consumed, setConsumed] = useState(false);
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

  // Stable refs to avoid stale closures in the open/close effect
  const startRef = useRef(startScanning);
  const stopRef = useRef(stopScanning);
  const clearRef = useRef(clearResults);
  const canStartRef = useRef(canStartScanning);
  startRef.current = startScanning;
  stopRef.current = stopScanning;
  clearRef.current = clearResults;
  canStartRef.current = canStartScanning;

  // Auto-start when modal opens
  useEffect(() => {
    if (open && canStartRef.current) {
      setConsumed(false);
      clearRef.current();
      startRef.current();
    }
    if (!open) {
      stopRef.current();
      setConsumed(false);
    }
  }, [open]);

  // Consume first result
  useEffect(() => {
    if (qrResults.length > 0 && !consumed) {
      setConsumed(true);
      onScan(qrResults[0].data);
    }
  }, [qrResults, consumed, onScan]);

  const isMobile =
    /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="sm:max-w-sm p-0 overflow-hidden"
        data-ocid="qr-scan-modal"
      >
        <DialogHeader className="px-4 pt-4 pb-2">
          <DialogTitle className="font-display text-sm flex items-center gap-2">
            <Camera className="h-4 w-4 text-accent" />
            Scan — {fieldLabel}
          </DialogTitle>
        </DialogHeader>

        <div className="relative bg-black aspect-square w-full overflow-hidden">
          {/* Video feed */}
          <video
            ref={videoRef}
            playsInline
            muted
            className="w-full h-full object-cover"
            style={{ transform: "scaleX(-1)" }}
          />
          {/* Hidden canvas for jsQR processing */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Targeting reticle */}
          {isActive && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-52 h-52">
                {/* Corner brackets */}
                <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl" />
                <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr" />
                <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl" />
                <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br" />
                {/* Scan line */}
                {isScanning && (
                  <span className="absolute left-0 right-0 top-1/2 h-px bg-accent/60 animate-pulse" />
                )}
              </div>
            </div>
          )}

          {/* Loading overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70">
              <Camera className="h-8 w-8 text-accent animate-pulse" />
              <p className="text-xs text-muted-foreground font-mono">
                Starting camera…
              </p>
            </div>
          )}

          {/* Not supported */}
          {isSupported === false && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/90 px-4 text-center">
              <AlertCircle className="h-8 w-8 text-destructive" />
              <p className="text-sm text-foreground font-semibold">
                Camera not supported
              </p>
              <p className="text-xs text-muted-foreground">
                Use a device with a camera or enter the value manually.
              </p>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/90 px-4 text-center">
              <AlertCircle className="h-8 w-8 text-destructive" />
              <p className="text-sm text-foreground font-semibold">
                Camera error
              </p>
              <p className="text-xs text-muted-foreground">{error.message}</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => startScanning()}
                className="text-xs h-7"
                data-ocid="qr-retry-btn"
              >
                Retry
              </Button>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-2 px-4 py-3">
          <div className="flex items-center gap-2">
            {!isActive && canStartScanning && (
              <Button
                size="sm"
                onClick={() => startScanning()}
                disabled={isLoading}
                className="h-8 text-xs"
                data-ocid="qr-start-btn"
              >
                <Camera className="h-3.5 w-3.5 mr-1.5" />
                Start Camera
              </Button>
            )}
            {isMobile && isActive && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => switchCamera()}
                disabled={isLoading || !isActive}
                className="h-8 text-xs"
                data-ocid="qr-switch-camera-btn"
              >
                <FlipHorizontal className="h-3.5 w-3.5 mr-1" />
                Flip
              </Button>
            )}
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={onClose}
            className="h-8 text-xs text-muted-foreground"
            data-ocid="qr-cancel-btn"
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Scan Button + Input composite ───────────────────────────────────────────

interface ScannableInputProps {
  id: string;
  label: React.ReactNode;
  ariaLabel?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  className?: string;
  "data-ocid"?: string;
  autoFocus?: boolean;
}

function ScannableInput({
  id,
  label,
  ariaLabel,
  placeholder,
  value,
  onChange,
  className = "",
  "data-ocid": dataOcid,
  autoFocus,
}: ScannableInputProps) {
  const [scanOpen, setScanOpen] = useState(false);
  const [flashing, setFlashing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleScan = useCallback(
    (scanned: string) => {
      onChange(scanned);
      setScanOpen(false);
      // Scan-flash feedback
      setFlashing(true);
      setTimeout(() => setFlashing(false), 600);
      // Refocus input after scan
      requestAnimationFrame(() => inputRef.current?.focus());
    },
    [onChange],
  );

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div
        className={`relative flex items-center gap-1.5 transition-all duration-300 rounded ${
          flashing ? "ring-2 ring-accent/70 bg-accent/8" : ""
        }`}
      >
        <Input
          ref={inputRef}
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`font-mono pr-9 ${className} ${flashing ? "border-accent/60" : ""}`}
          data-ocid={dataOcid}
          autoFocus={autoFocus}
        />
        <button
          type="button"
          onClick={() => setScanOpen(true)}
          disabled={scanOpen}
          aria-label={ariaLabel ? `Scan ${ariaLabel}` : "Scan field"}
          title={
            ariaLabel
              ? `Scan barcode / QR for ${ariaLabel}`
              : "Scan barcode / QR"
          }
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-6 w-6 flex items-center justify-center rounded text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          data-ocid={dataOcid ? `${dataOcid}-scan` : `scan-btn-${id}`}
        >
          <Camera className="h-3.5 w-3.5" />
        </button>

        {/* Flash overlay indicator */}
        {flashing && (
          <span className="pointer-events-none absolute inset-0 rounded animate-ping bg-accent/10" />
        )}
      </div>

      <QRScanModal
        open={scanOpen}
        fieldLabel={label}
        onScan={handleScan}
        onClose={() => setScanOpen(false)}
      />
    </div>
  );
}

// ─── Line Item Row ─────────────────────────────────────────────────────────────

function LineItemRow({
  item,
  receiptId,
  receiptStatus,
  bins,
}: {
  item: ReceiptLineItemView;
  receiptId: string;
  receiptStatus: ReceiptStatus;
  bins: BinView[];
}) {
  const updateLine = useUpdateReceiptLineItem();
  const [qtyInput, setQtyInput] = useState(item.qtyReceived.toString());
  const [binInput, setBinInput] = useState(item.targetBinId);
  const [editing, setEditing] = useState(false);
  const isComplete = receiptStatus === ReceiptStatus.completed;

  const binLabel =
    bins.find((b) => b.id === item.targetBinId)?.code ||
    item.targetBinId ||
    "—";

  const pct =
    item.qtyExpected > 0n
      ? Math.round((Number(item.qtyReceived) / Number(item.qtyExpected)) * 100)
      : 0;

  const saveEdits = async () => {
    await updateLine.mutateAsync({
      receiptId,
      lineItemId: item.id,
      qtyReceived: BigInt(qtyInput || "0"),
      targetBinId: binInput || undefined,
    });
    setEditing(false);
  };

  const cancelEdit = () => {
    setQtyInput(item.qtyReceived.toString());
    setBinInput(item.targetBinId);
    setEditing(false);
  };

  return (
    <tr
      className="border-b border-border hover:bg-muted/20 transition-colors group"
      data-ocid={`line-item-${item.id}`}
    >
      <td className="px-4 py-3 font-mono text-xs font-semibold text-accent">
        {item.sku}
      </td>
      <td className="px-4 py-3 text-sm text-foreground truncate max-w-[200px]">
        {item.description || <span className="text-muted-foreground">—</span>}
      </td>
      <td className="px-4 py-3 font-mono text-xs text-right text-muted-foreground">
        {item.qtyExpected.toString()}
      </td>
      {/* Received qty — inline editable */}
      <td className="px-4 py-3 font-mono text-xs text-right">
        {editing && !isComplete ? (
          <Input
            type="number"
            min="0"
            value={qtyInput}
            onChange={(e) => setQtyInput(e.target.value)}
            className="h-7 w-20 text-right font-mono text-xs ml-auto"
            autoFocus
          />
        ) : (
          <button
            type="button"
            onClick={() => !isComplete && setEditing(true)}
            title={isComplete ? undefined : "Click to edit"}
            className={`font-mono text-xs rounded px-1.5 py-0.5 transition-colors ${
              isComplete
                ? "cursor-default"
                : "cursor-pointer hover:bg-accent/15 hover:text-accent"
            } ${
              pct >= 100
                ? "text-emerald-400"
                : pct > 0
                  ? "text-amber-400"
                  : "text-muted-foreground"
            }`}
          >
            {item.qtyReceived.toString()}
          </button>
        )}
      </td>
      {/* Completion % pill */}
      <td className="px-4 py-3 text-center">
        <span
          className={`inline-block rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
            pct >= 100
              ? "bg-emerald-500/15 text-emerald-400"
              : pct > 0
                ? "bg-amber-500/15 text-amber-400"
                : "bg-muted text-muted-foreground"
          }`}
        >
          {pct}%
        </span>
      </td>
      {/* Bin location — inline editable */}
      <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
        {editing && !isComplete ? (
          <Input
            value={binInput}
            onChange={(e) => setBinInput(e.target.value)}
            placeholder="BIN-XXX"
            className="h-7 w-28 font-mono text-xs"
          />
        ) : (
          binLabel
        )}
      </td>
      <td className="px-4 py-3 font-mono text-xs text-muted-foreground capitalize">
        {item.condition || "—"}
      </td>
      {/* Edit / Save / Cancel actions */}
      <td className="px-3 py-3 text-right whitespace-nowrap">
        {!isComplete &&
          (editing ? (
            <span className="flex items-center gap-1 justify-end">
              <Button
                type="button"
                size="sm"
                className="h-6 px-2 text-[10px]"
                onClick={saveEdits}
                disabled={updateLine.isPending}
                data-ocid={`save-line-${item.id}`}
              >
                Save
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="h-6 px-2 text-[10px]"
                onClick={cancelEdit}
              >
                ✕
              </Button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono text-muted-foreground hover:text-accent"
              data-ocid={`edit-line-${item.id}`}
            >
              Edit
            </button>
          ))}
      </td>
    </tr>
  );
}

// ─── Receipt Row ──────────────────────────────────────────────────────────────

const LINE_HEADERS = [
  "Part No.",
  "Description",
  "Expected",
  "Received",
  "%",
  "Location / Bin",
  "Condition",
  "",
] as const;

function ReceiptRow({
  receipt,
  bins,
  isAdmin,
  onAddLine,
}: {
  receipt: ReceiptView;
  bins: BinView[];
  isAdmin: boolean;
  onAddLine: (receiptId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const completeReceipt = useCompleteReceipt();

  const totalExpected = receipt.lineItems.reduce(
    (s, li) => s + li.qtyExpected,
    0n,
  );
  const totalReceived = receipt.lineItems.reduce(
    (s, li) => s + li.qtyReceived,
    0n,
  );
  const lineCount = receipt.lineItems.length;

  return (
    <div
      className="rounded border border-border bg-card overflow-hidden"
      data-ocid={`receipt-${receipt.id}`}
    >
      {/* ── Header row ── */}
      <div className="flex items-center justify-between px-4 py-3 bg-muted/20 gap-3 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="flex items-center gap-2 text-foreground hover:text-accent transition-colors"
            aria-expanded={expanded}
            data-ocid={`receipt-toggle-${receipt.id}`}
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" />
            )}
            <span className="font-mono text-sm font-bold text-accent">
              {receipt.poNumber}
            </span>
          </button>
          <ReceiptStatusBadge status={receipt.status} />
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground shrink-0 flex-wrap">
          <span className="font-mono hidden sm:block">
            {formatDate(receipt.date)}
          </span>
          <span className="font-mono">
            <span className="text-foreground font-semibold">
              {totalReceived.toString()}
            </span>
            /{totalExpected.toString()} units
          </span>
          <span className="font-mono">{lineCount} lines</span>

          {receipt.status !== ReceiptStatus.completed && (
            <button
              type="button"
              onClick={() => onAddLine(receipt.id)}
              className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors border border-border rounded px-2 py-0.5"
              data-ocid={`add-line-btn-${receipt.id}`}
            >
              + Line
            </button>
          )}

          {isAdmin && receipt.status === ReceiptStatus.inProgress && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => completeReceipt.mutate(receipt.id)}
              disabled={completeReceipt.isPending}
              className="text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10 h-7 text-xs"
              data-ocid={`complete-receipt-${receipt.id}`}
            >
              <CheckCircle className="h-3.5 w-3.5 mr-1.5" />
              Complete
            </Button>
          )}
        </div>
      </div>

      {/* ── Line items ── */}
      {expanded && (
        <div className="overflow-x-auto">
          {lineCount === 0 ? (
            <div className="px-6 py-8 flex flex-col items-center gap-2 text-center">
              <ClipboardList className="h-8 w-8 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">
                No line items yet.
              </p>
              {receipt.status !== ReceiptStatus.completed && (
                <button
                  type="button"
                  onClick={() => onAddLine(receipt.id)}
                  className="text-xs text-accent hover:underline font-mono"
                >
                  Add first line item
                </button>
              )}
            </div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/10">
                  {LINE_HEADERS.map((h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-left font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground first:text-accent"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {receipt.lineItems.map((li) => (
                  <LineItemRow
                    key={li.id}
                    item={li}
                    receiptId={receipt.id}
                    receiptStatus={receipt.status}
                    bins={bins}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Add Line Form ─────────────────────────────────────────────────────────────

function AddLineDialog({
  receiptId,
  bins,
  open,
  onClose,
}: {
  receiptId: string | null;
  bins: BinView[];
  open: boolean;
  onClose: () => void;
}) {
  const addLineItem = useAddReceiptLineItem();
  const [form, setForm] = useState({
    locationPartNo: "",
    dnNo: "",
    sku: "",
    description: "",
    qtyExpected: "",
    condition: "Good",
    targetBinId: "",
  });

  const set = (k: keyof typeof form) => (val: string) =>
    setForm((f) => ({ ...f, [k]: val }));

  const handleSubmit = async () => {
    if (!receiptId || !form.sku.trim()) return;
    const effectiveSku = form.locationPartNo.trim()
      ? `${form.locationPartNo.trim()}/${form.sku.trim()}`
      : form.sku.trim();

    await addLineItem.mutateAsync({
      receiptId,
      lineItemId: nanoid(),
      sku: effectiveSku,
      description: form.dnNo.trim()
        ? `[DN: ${form.dnNo.trim()}] ${form.description.trim()}`
        : form.description.trim(),
      qtyExpected: BigInt(form.qtyExpected || "0"),
      condition: form.condition || "Good",
      targetBinId: form.targetBinId.trim(),
    });

    setForm({
      locationPartNo: "",
      dnNo: "",
      sku: "",
      description: "",
      qtyExpected: "",
      condition: "Good",
      targetBinId: "",
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg" data-ocid="add-line-dialog">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <PackageCheck className="h-5 w-5 text-accent" />
            Add Line Item
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Row 1: Location Part No. + DN No. — scannable */}
          <div className="grid grid-cols-2 gap-3">
            <ScannableInput
              id="add-loc-part"
              label="Location Part No."
              placeholder="e.g. LOC-A1"
              value={form.locationPartNo}
              onChange={set("locationPartNo")}
              data-ocid="line-location-part-input"
            />
            <ScannableInput
              id="add-dn-no"
              label="DN No."
              placeholder="e.g. DN-2024-00123"
              value={form.dnNo}
              onChange={set("dnNo")}
              data-ocid="line-dn-input"
            />
          </div>

          {/* Row 2: Part No. (SKU) + Description — Part No. is scannable */}
          <div className="grid grid-cols-2 gap-3">
            <ScannableInput
              id="add-sku"
              label={
                <>
                  Part No. <span className="text-destructive">*</span>
                </>
              }
              placeholder="e.g. #825872"
              value={form.sku}
              onChange={set("sku")}
              data-ocid="line-sku-input"
            />
            <div className="space-y-1.5">
              <Label htmlFor="add-desc">Description</Label>
              <Input
                id="add-desc"
                placeholder="Material description"
                value={form.description}
                onChange={(e) => set("description")(e.target.value)}
                data-ocid="line-desc-input"
              />
            </div>
          </div>

          {/* Row 3: Qty + Bin + Condition */}
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="add-qty">Expected Qty</Label>
              <Input
                id="add-qty"
                type="number"
                min="0"
                placeholder="0"
                value={form.qtyExpected}
                onChange={(e) => set("qtyExpected")(e.target.value)}
                className="font-mono"
                data-ocid="line-qty-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="add-bin">Target Bin</Label>
              {bins.length > 0 ? (
                <Select
                  value={form.targetBinId}
                  onValueChange={(v) =>
                    setForm((f) => ({ ...f, targetBinId: v }))
                  }
                >
                  <SelectTrigger
                    id="add-bin"
                    className="font-mono text-xs h-9"
                    data-ocid="line-bin-select"
                  >
                    <SelectValue placeholder="Select bin" />
                  </SelectTrigger>
                  <SelectContent>
                    {bins.map((b) => (
                      <SelectItem
                        key={b.id}
                        value={b.id}
                        className="font-mono text-xs"
                      >
                        {b.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  id="add-bin"
                  placeholder="BIN-XXX"
                  value={form.targetBinId}
                  onChange={(e) => set("targetBinId")(e.target.value)}
                  className="font-mono"
                  data-ocid="line-bin-input"
                />
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="add-condition">Condition</Label>
              <Select
                value={form.condition}
                onValueChange={(v) => setForm((f) => ({ ...f, condition: v }))}
              >
                <SelectTrigger
                  id="add-condition"
                  className="font-mono text-xs h-9"
                  data-ocid="line-condition-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Good", "Damaged", "Partial", "QC Hold"].map((c) => (
                    <SelectItem key={c} value={c} className="font-mono text-xs">
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={addLineItem.isPending || !form.sku.trim()}
            data-ocid="add-line-submit"
          >
            {addLineItem.isPending ? "Adding…" : "Add Line Item"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── New Receipt Dialog ────────────────────────────────────────────────────────

function NewReceiptDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const createReceipt = useCreateReceipt();
  const [poNumber, setPoNumber] = useState("");
  const [dnNumber, setDnNumber] = useState("");

  const handleCreate = async () => {
    const effectivePo = dnNumber.trim()
      ? `${poNumber.trim() || "PO"} / DN: ${dnNumber.trim()}`
      : poNumber.trim();
    if (!effectivePo) return;

    await createReceipt.mutateAsync({ id: nanoid(), poNumber: effectivePo });
    setPoNumber("");
    setDnNumber("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-ocid="new-receipt-dialog">
        <DialogHeader>
          <DialogTitle className="font-display flex items-center gap-2">
            <PackageCheck className="h-5 w-5 text-accent" />
            New Material Receipt
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          <ScannableInput
            id="nr-po"
            label="PO Number"
            placeholder="e.g. PO-2024-00045"
            value={poNumber}
            onChange={setPoNumber}
            data-ocid="po-number-input"
            autoFocus
          />
          <ScannableInput
            id="nr-dn"
            label="DN No. (Delivery Note)"
            placeholder="e.g. DN-2024-00123"
            value={dnNumber}
            onChange={setDnNumber}
            data-ocid="dn-number-input"
          />
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleCreate}
            disabled={
              createReceipt.isPending || (!poNumber.trim() && !dnNumber.trim())
            }
            data-ocid="create-receipt-submit"
          >
            {createReceipt.isPending ? "Creating…" : "Create Receipt"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Status Filter Tabs ────────────────────────────────────────────────────────

type FilterValue = "all" | ReceiptStatus;

const FILTER_TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: ReceiptStatus.pending, label: "Pending" },
  { value: ReceiptStatus.inProgress, label: "In Progress" },
  { value: ReceiptStatus.completed, label: "Completed" },
];

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function Receiving() {
  const { data: receipts = [], isLoading } = useReceipts();
  const { data: bins = [] } = useBins();
  const { isAuthenticated } = useAuth();

  const [showNewReceipt, setShowNewReceipt] = useState(false);
  const [addLineForId, setAddLineForId] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterValue>("all");
  const [search, setSearch] = useState("");

  const isAdmin = isAuthenticated;

  if (isLoading) return <PageLoader />;

  const filtered = receipts
    .filter((r) => filter === "all" || r.status === filter)
    .filter(
      (r) =>
        !search.trim() ||
        r.poNumber.toLowerCase().includes(search.toLowerCase()),
    );

  const counts = receipts.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <div
      className="p-4 md:p-6 space-y-5 max-w-screen-xl mx-auto"
      data-ocid="receiving-page"
    >
      {/* ── Page header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-xl font-bold text-foreground tracking-tight">
            Material Receiving
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Log inbound deliveries · assign bins · confirm received quantities
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setShowNewReceipt(true)}
          data-ocid="create-receipt-btn"
          className="shrink-0"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          New Receipt
        </Button>
      </div>

      {/* ── Search + Filter bar ── */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search PO / DN…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 font-mono text-xs"
            data-ocid="receipt-search"
          />
        </div>

        <div
          className="flex items-center gap-0.5 border border-border rounded overflow-hidden"
          data-ocid="receipt-filters"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab.value === "all" ? receipts.length : (counts[tab.value] ?? 0);
            return (
              <button
                type="button"
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                  filter === tab.value
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
                data-ocid={`filter-${tab.value}`}
              >
                {tab.label}
                {count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9px] leading-none font-bold ${
                      filter === tab.value
                        ? "bg-accent-foreground/20 text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <span className="ml-auto font-mono text-[11px] text-muted-foreground">
          {filtered.length} receipts
        </span>
      </div>

      {/* ── Receipt list ── */}
      {isLoading ? (
        <div className="space-y-3">
          {(["s1", "s2", "s3", "s4"] as const).map((k) => (
            <Skeleton key={k} className="h-14 w-full rounded" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded border border-dashed border-border bg-card/50 py-20 gap-4"
          data-ocid="receipts-empty"
        >
          <PackageCheck className="h-12 w-12 text-muted-foreground/25" />
          <div className="text-center">
            <p className="font-display font-semibold text-foreground">
              {search || filter !== "all"
                ? "No matching receipts"
                : "No receipts yet"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {search || filter !== "all"
                ? "Adjust search or filter to see results."
                : "Start by creating your first material receipt."}
            </p>
          </div>
          {!search && filter === "all" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowNewReceipt(true)}
              data-ocid="create-first-receipt-btn"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Create First Receipt
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5" data-ocid="receipts-list">
          {filtered.map((r) => (
            <ReceiptRow
              key={r.id}
              receipt={r}
              bins={bins}
              isAdmin={isAdmin}
              onAddLine={setAddLineForId}
            />
          ))}
        </div>
      )}

      {/* ── Dialogs ── */}
      <NewReceiptDialog
        open={showNewReceipt}
        onClose={() => setShowNewReceipt(false)}
      />
      <AddLineDialog
        receiptId={addLineForId}
        bins={bins}
        open={!!addLineForId}
        onClose={() => setAddLineForId(null)}
      />
    </div>
  );
}
