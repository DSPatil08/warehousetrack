import { c as createLucideIcon, b as useAuth, r as reactExports, j as jsxRuntimeExports, P as PageLoader, B as Button, d as PackageCheck, C as ClipboardList } from "./index-DCfR8W59.js";
import { P as Plus, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter, L as Label } from "./label-A0vhaDD4.js";
import { j as useReceipts, k as useBins, I as Input, R as ReceiptStatus, l as useCompleteReceipt, C as ChevronDown, m as useCreateReceipt, n as useAddReceiptLineItem, o as useUpdateReceiptLineItem, X } from "./useBackend-C43myi-0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CScRxemU.js";
import { S as Skeleton } from "./skeleton-CSRVoMJb.js";
import { u as useQRScanner } from "./useQRScanner-tWNNb4dQ.js";
import { C as ChevronUp, R as ReceiptStatusBadge } from "./StatusBadge-Rc9ytUjg.js";
import { n as nanoid } from "./uid-DJhA8Ku_.js";
import { S as Search } from "./search-BIjpjxMH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
];
const Camera = createLucideIcon("camera", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3", key: "1i73f7" }],
  ["path", { d: "M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3", key: "saxlbk" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 14v2", key: "8jcxud" }],
  ["path", { d: "M12 8v2", key: "1woqiv" }],
  ["path", { d: "M12 2v2", key: "tus03m" }]
];
const FlipHorizontal = createLucideIcon("flip-horizontal", __iconNode);
function formatDate(ts) {
  const ms = Number(ts / 1000000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleDateString(void 0, {
    month: "short",
    day: "2-digit",
    year: "numeric"
  });
}
function QRScanModal({ open, fieldLabel, onScan, onClose }) {
  const [consumed, setConsumed] = reactExports.useState(false);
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
    canvasRef
  } = useQRScanner({
    facingMode: "environment",
    scanInterval: 100,
    maxResults: 3
  });
  const startRef = reactExports.useRef(startScanning);
  const stopRef = reactExports.useRef(stopScanning);
  const clearRef = reactExports.useRef(clearResults);
  const canStartRef = reactExports.useRef(canStartScanning);
  startRef.current = startScanning;
  stopRef.current = stopScanning;
  clearRef.current = clearResults;
  canStartRef.current = canStartScanning;
  reactExports.useEffect(() => {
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
  reactExports.useEffect(() => {
    if (qrResults.length > 0 && !consumed) {
      setConsumed(true);
      onScan(qrResults[0].data);
    }
  }, [qrResults, consumed, onScan]);
  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-sm p-0 overflow-hidden",
      "data-ocid": "qr-scan-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-4 pt-4 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-4 w-4 text-accent" }),
          "Scan — ",
          fieldLabel
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-black aspect-square w-full overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "video",
            {
              ref: videoRef,
              playsInline: true,
              muted: true,
              className: "w-full h-full object-cover",
              style: { transform: "scaleX(-1)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "hidden" }),
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-52 h-52", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br" }),
            isScanning && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0 right-0 top-1/2 h-px bg-accent/60 animate-pulse" })
          ] }) }),
          isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-8 w-8 text-accent animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: "Starting camera…" })
          ] }),
          isSupported === false && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/90 px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-8 w-8 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-semibold", children: "Camera not supported" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Use a device with a camera or enter the value manually." })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/90 px-4 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-8 w-8 text-destructive" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground font-semibold", children: "Camera error" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: error.message }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => startScanning(),
                className: "text-xs h-7",
                "data-ocid": "qr-retry-btn",
                children: "Retry"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            !isActive && canStartScanning && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: () => startScanning(),
                disabled: isLoading,
                className: "h-8 text-xs",
                "data-ocid": "qr-start-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Start Camera"
                ]
              }
            ),
            isMobile && isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => switchCamera(),
                disabled: isLoading || !isActive,
                className: "h-8 text-xs",
                "data-ocid": "qr-switch-camera-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FlipHorizontal, { className: "h-3.5 w-3.5 mr-1" }),
                  "Flip"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: onClose,
              className: "h-8 text-xs text-muted-foreground",
              "data-ocid": "qr-cancel-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5 mr-1" }),
                "Cancel"
              ]
            }
          )
        ] })
      ]
    }
  ) });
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
  autoFocus
}) {
  const [scanOpen, setScanOpen] = reactExports.useState(false);
  const [flashing, setFlashing] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  const handleScan = reactExports.useCallback(
    (scanned) => {
      onChange(scanned);
      setScanOpen(false);
      setFlashing(true);
      setTimeout(() => setFlashing(false), 600);
      requestAnimationFrame(() => {
        var _a;
        return (_a = inputRef.current) == null ? void 0 : _a.focus();
      });
    },
    [onChange]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: id, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `relative flex items-center gap-1.5 transition-all duration-300 rounded ${flashing ? "ring-2 ring-accent/70 bg-accent/8" : ""}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              ref: inputRef,
              id,
              placeholder,
              value,
              onChange: (e) => onChange(e.target.value),
              className: `font-mono pr-9 ${className} ${flashing ? "border-accent/60" : ""}`,
              "data-ocid": dataOcid,
              autoFocus
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setScanOpen(true),
              disabled: scanOpen,
              "aria-label": ariaLabel ? `Scan ${ariaLabel}` : "Scan field",
              title: ariaLabel ? `Scan barcode / QR for ${ariaLabel}` : "Scan barcode / QR",
              className: "absolute right-1.5 top-1/2 -translate-y-1/2 h-6 w-6 flex items-center justify-center rounded text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
              "data-ocid": dataOcid ? `${dataOcid}-scan` : `scan-btn-${id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "h-3.5 w-3.5" })
            }
          ),
          flashing && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "pointer-events-none absolute inset-0 rounded animate-ping bg-accent/10" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      QRScanModal,
      {
        open: scanOpen,
        fieldLabel: label,
        onScan: handleScan,
        onClose: () => setScanOpen(false)
      }
    )
  ] });
}
function LineItemRow({
  item,
  receiptId,
  receiptStatus,
  bins
}) {
  var _a;
  const updateLine = useUpdateReceiptLineItem();
  const [qtyInput, setQtyInput] = reactExports.useState(item.qtyReceived.toString());
  const [binInput, setBinInput] = reactExports.useState(item.targetBinId);
  const [editing, setEditing] = reactExports.useState(false);
  const isComplete = receiptStatus === ReceiptStatus.completed;
  const binLabel = ((_a = bins.find((b) => b.id === item.targetBinId)) == null ? void 0 : _a.code) || item.targetBinId || "—";
  const pct = item.qtyExpected > 0n ? Math.round(Number(item.qtyReceived) / Number(item.qtyExpected) * 100) : 0;
  const saveEdits = async () => {
    await updateLine.mutateAsync({
      receiptId,
      lineItemId: item.id,
      qtyReceived: BigInt(qtyInput || "0"),
      targetBinId: binInput || void 0
    });
    setEditing(false);
  };
  const cancelEdit = () => {
    setQtyInput(item.qtyReceived.toString());
    setBinInput(item.targetBinId);
    setEditing(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border hover:bg-muted/20 transition-colors group",
      "data-ocid": `line-item-${item.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs font-semibold text-accent", children: item.sku }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-foreground truncate max-w-[200px]", children: item.description || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-right text-muted-foreground", children: item.qtyExpected.toString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-right", children: editing && !isComplete ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: "0",
            value: qtyInput,
            onChange: (e) => setQtyInput(e.target.value),
            className: "h-7 w-20 text-right font-mono text-xs ml-auto",
            autoFocus: true
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => !isComplete && setEditing(true),
            title: isComplete ? void 0 : "Click to edit",
            className: `font-mono text-xs rounded px-1.5 py-0.5 transition-colors ${isComplete ? "cursor-default" : "cursor-pointer hover:bg-accent/15 hover:text-accent"} ${pct >= 100 ? "text-emerald-400" : pct > 0 ? "text-amber-400" : "text-muted-foreground"}`,
            children: item.qtyReceived.toString()
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `inline-block rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${pct >= 100 ? "bg-emerald-500/15 text-emerald-400" : pct > 0 ? "bg-amber-500/15 text-amber-400" : "bg-muted text-muted-foreground"}`,
            children: [
              pct,
              "%"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: editing && !isComplete ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: binInput,
            onChange: (e) => setBinInput(e.target.value),
            placeholder: "BIN-XXX",
            className: "h-7 w-28 font-mono text-xs"
          }
        ) : binLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground capitalize", children: item.condition || "—" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right whitespace-nowrap", children: !isComplete && (editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 justify-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              className: "h-6 px-2 text-[10px]",
              onClick: saveEdits,
              disabled: updateLine.isPending,
              "data-ocid": `save-line-${item.id}`,
              children: "Save"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "ghost",
              className: "h-6 px-2 text-[10px]",
              onClick: cancelEdit,
              children: "✕"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setEditing(true),
            className: "opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono text-muted-foreground hover:text-accent",
            "data-ocid": `edit-line-${item.id}`,
            children: "Edit"
          }
        )) })
      ]
    }
  );
}
const LINE_HEADERS = [
  "Part No.",
  "Description",
  "Expected",
  "Received",
  "%",
  "Location / Bin",
  "Condition",
  ""
];
function ReceiptRow({
  receipt,
  bins,
  isAdmin,
  onAddLine
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const completeReceipt = useCompleteReceipt();
  const totalExpected = receipt.lineItems.reduce(
    (s, li) => s + li.qtyExpected,
    0n
  );
  const totalReceived = receipt.lineItems.reduce(
    (s, li) => s + li.qtyReceived,
    0n
  );
  const lineCount = receipt.lineItems.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded border border-border bg-card overflow-hidden",
      "data-ocid": `receipt-${receipt.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 bg-muted/20 gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setExpanded((e) => !e),
                className: "flex items-center gap-2 text-foreground hover:text-accent transition-colors",
                "aria-expanded": expanded,
                "data-ocid": `receipt-toggle-${receipt.id}`,
                children: [
                  expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4 shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-sm font-bold text-accent", children: receipt.poNumber })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ReceiptStatusBadge, { status: receipt.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground shrink-0 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono hidden sm:block", children: formatDate(receipt.date) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-semibold", children: totalReceived.toString() }),
              "/",
              totalExpected.toString(),
              " units"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
              lineCount,
              " lines"
            ] }),
            receipt.status !== ReceiptStatus.completed && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onAddLine(receipt.id),
                className: "font-mono text-xs text-muted-foreground hover:text-accent transition-colors border border-border rounded px-2 py-0.5",
                "data-ocid": `add-line-btn-${receipt.id}`,
                children: "+ Line"
              }
            ),
            isAdmin && receipt.status === ReceiptStatus.inProgress && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => completeReceipt.mutate(receipt.id),
                disabled: completeReceipt.isPending,
                className: "text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10 h-7 text-xs",
                "data-ocid": `complete-receipt-${receipt.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Complete"
                ]
              }
            )
          ] })
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: lineCount === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-8 flex flex-col items-center gap-2 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-8 w-8 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No line items yet." }),
          receipt.status !== ReceiptStatus.completed && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onAddLine(receipt.id),
              className: "text-xs text-accent hover:underline font-mono",
              children: "Add first line item"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/10", children: LINE_HEADERS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: "px-4 py-2.5 text-left font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground first:text-accent",
              children: h
            },
            h
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: receipt.lineItems.map((li) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            LineItemRow,
            {
              item: li,
              receiptId: receipt.id,
              receiptStatus: receipt.status,
              bins
            },
            li.id
          )) })
        ] }) })
      ]
    }
  );
}
function AddLineDialog({
  receiptId,
  bins,
  open,
  onClose
}) {
  const addLineItem = useAddReceiptLineItem();
  const [form, setForm] = reactExports.useState({
    locationPartNo: "",
    dnNo: "",
    sku: "",
    description: "",
    qtyExpected: "",
    condition: "Good",
    targetBinId: ""
  });
  const set = (k) => (val) => setForm((f) => ({ ...f, [k]: val }));
  const handleSubmit = async () => {
    if (!receiptId || !form.sku.trim()) return;
    const effectiveSku = form.locationPartNo.trim() ? `${form.locationPartNo.trim()}/${form.sku.trim()}` : form.sku.trim();
    await addLineItem.mutateAsync({
      receiptId,
      lineItemId: nanoid(),
      sku: effectiveSku,
      description: form.dnNo.trim() ? `[DN: ${form.dnNo.trim()}] ${form.description.trim()}` : form.description.trim(),
      qtyExpected: BigInt(form.qtyExpected || "0"),
      condition: form.condition || "Good",
      targetBinId: form.targetBinId.trim()
    });
    setForm({
      locationPartNo: "",
      dnNo: "",
      sku: "",
      description: "",
      qtyExpected: "",
      condition: "Good",
      targetBinId: ""
    });
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", "data-ocid": "add-line-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCheck, { className: "h-5 w-5 text-accent" }),
      "Add Line Item"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ScannableInput,
          {
            id: "add-loc-part",
            label: "Location Part No.",
            placeholder: "e.g. LOC-A1",
            value: form.locationPartNo,
            onChange: set("locationPartNo"),
            "data-ocid": "line-location-part-input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ScannableInput,
          {
            id: "add-dn-no",
            label: "DN No.",
            placeholder: "e.g. DN-2024-00123",
            value: form.dnNo,
            onChange: set("dnNo"),
            "data-ocid": "line-dn-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ScannableInput,
          {
            id: "add-sku",
            label: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              "Part No. ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            placeholder: "e.g. #825872",
            value: form.sku,
            onChange: set("sku"),
            "data-ocid": "line-sku-input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-desc", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "add-desc",
              placeholder: "Material description",
              value: form.description,
              onChange: (e) => set("description")(e.target.value),
              "data-ocid": "line-desc-input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-qty", children: "Expected Qty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "add-qty",
              type: "number",
              min: "0",
              placeholder: "0",
              value: form.qtyExpected,
              onChange: (e) => set("qtyExpected")(e.target.value),
              className: "font-mono",
              "data-ocid": "line-qty-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-bin", children: "Target Bin" }),
          bins.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.targetBinId,
              onValueChange: (v) => setForm((f) => ({ ...f, targetBinId: v })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "add-bin",
                    className: "font-mono text-xs h-9",
                    "data-ocid": "line-bin-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select bin" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: bins.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectItem,
                  {
                    value: b.id,
                    className: "font-mono text-xs",
                    children: b.code
                  },
                  b.id
                )) })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "add-bin",
              placeholder: "BIN-XXX",
              value: form.targetBinId,
              onChange: (e) => set("targetBinId")(e.target.value),
              className: "font-mono",
              "data-ocid": "line-bin-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "add-condition", children: "Condition" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.condition,
              onValueChange: (v) => setForm((f) => ({ ...f, condition: v })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "add-condition",
                    className: "font-mono text-xs h-9",
                    "data-ocid": "line-condition-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["Good", "Damaged", "Partial", "QC Hold"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, className: "font-mono text-xs", children: c }, c)) })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleSubmit,
          disabled: addLineItem.isPending || !form.sku.trim(),
          "data-ocid": "add-line-submit",
          children: addLineItem.isPending ? "Adding…" : "Add Line Item"
        }
      )
    ] })
  ] }) });
}
function NewReceiptDialog({
  open,
  onClose
}) {
  const createReceipt = useCreateReceipt();
  const [poNumber, setPoNumber] = reactExports.useState("");
  const [dnNumber, setDnNumber] = reactExports.useState("");
  const handleCreate = async () => {
    const effectivePo = dnNumber.trim() ? `${poNumber.trim() || "PO"} / DN: ${dnNumber.trim()}` : poNumber.trim();
    if (!effectivePo) return;
    await createReceipt.mutateAsync({ id: nanoid(), poNumber: effectivePo });
    setPoNumber("");
    setDnNumber("");
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "new-receipt-dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCheck, { className: "h-5 w-5 text-accent" }),
      "New Material Receipt"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ScannableInput,
        {
          id: "nr-po",
          label: "PO Number",
          placeholder: "e.g. PO-2024-00045",
          value: poNumber,
          onChange: setPoNumber,
          "data-ocid": "po-number-input",
          autoFocus: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ScannableInput,
        {
          id: "nr-dn",
          label: "DN No. (Delivery Note)",
          placeholder: "e.g. DN-2024-00123",
          value: dnNumber,
          onChange: setDnNumber,
          "data-ocid": "dn-number-input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleCreate,
          disabled: createReceipt.isPending || !poNumber.trim() && !dnNumber.trim(),
          "data-ocid": "create-receipt-submit",
          children: createReceipt.isPending ? "Creating…" : "Create Receipt"
        }
      )
    ] })
  ] }) });
}
const FILTER_TABS = [
  { value: "all", label: "All" },
  { value: ReceiptStatus.pending, label: "Pending" },
  { value: ReceiptStatus.inProgress, label: "In Progress" },
  { value: ReceiptStatus.completed, label: "Completed" }
];
function Receiving() {
  const { data: receipts = [], isLoading } = useReceipts();
  const { data: bins = [] } = useBins();
  const { isAuthenticated } = useAuth();
  const [showNewReceipt, setShowNewReceipt] = reactExports.useState(false);
  const [addLineForId, setAddLineForId] = reactExports.useState(null);
  const [filter, setFilter] = reactExports.useState("all");
  const [search, setSearch] = reactExports.useState("");
  const isAdmin = isAuthenticated;
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  const filtered = receipts.filter((r) => filter === "all" || r.status === filter).filter(
    (r) => !search.trim() || r.poNumber.toLowerCase().includes(search.toLowerCase())
  );
  const counts = receipts.reduce(
    (acc, r) => {
      acc[r.status] = (acc[r.status] ?? 0) + 1;
      return acc;
    },
    {}
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-4 md:p-6 space-y-5 max-w-screen-xl mx-auto",
      "data-ocid": "receiving-page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground tracking-tight", children: "Material Receiving" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Log inbound deliveries · assign bins · confirm received quantities" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: () => setShowNewReceipt(true),
              "data-ocid": "create-receipt-btn",
              className: "shrink-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
                "New Receipt"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-[180px] max-w-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search PO / DN…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-8 h-8 font-mono text-xs",
                "data-ocid": "receipt-search"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center gap-0.5 border border-border rounded overflow-hidden",
              "data-ocid": "receipt-filters",
              children: FILTER_TABS.map((tab) => {
                const count = tab.value === "all" ? receipts.length : counts[tab.value] ?? 0;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setFilter(tab.value),
                    className: `px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${filter === tab.value ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted/30"}`,
                    "data-ocid": `filter-${tab.value}`,
                    children: [
                      tab.label,
                      count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `rounded-full px-1.5 py-0.5 text-[9px] leading-none font-bold ${filter === tab.value ? "bg-accent-foreground/20 text-accent-foreground" : "bg-muted text-muted-foreground"}`,
                          children: count
                        }
                      )
                    ]
                  },
                  tab.value
                );
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-mono text-[11px] text-muted-foreground", children: [
            filtered.length,
            " receipts"
          ] })
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center rounded border border-dashed border-border bg-card/50 py-20 gap-4",
            "data-ocid": "receipts-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PackageCheck, { className: "h-12 w-12 text-muted-foreground/25" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: search || filter !== "all" ? "No matching receipts" : "No receipts yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: search || filter !== "all" ? "Adjust search or filter to see results." : "Start by creating your first material receipt." })
              ] }),
              !search && filter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => setShowNewReceipt(true),
                  "data-ocid": "create-first-receipt-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
                    "Create First Receipt"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "receipts-list", children: filtered.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReceiptRow,
          {
            receipt: r,
            bins,
            isAdmin,
            onAddLine: setAddLineForId
          },
          r.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NewReceiptDialog,
          {
            open: showNewReceipt,
            onClose: () => setShowNewReceipt(false)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddLineDialog,
          {
            receiptId: addLineForId,
            bins,
            open: !!addLineForId,
            onClose: () => setAddLineForId(null)
          }
        )
      ]
    }
  );
}
export {
  Receiving as default
};
