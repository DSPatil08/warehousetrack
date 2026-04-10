import { c as createLucideIcon, b as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, P as PageLoader, E as ErrorAlert, e as MoveRight, T as TriangleAlert } from "./index-DCfR8W59.js";
import { P as Plus, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label, d as DialogFooter } from "./label-A0vhaDD4.js";
import { p as useMovements, g as useMaterials, q as useZones, r as useRecordMovement, M as MovementType, I as Input, X } from "./useBackend-C43myi-0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CScRxemU.js";
import { u as useQRScanner } from "./useQRScanner-tWNNb4dQ.js";
import { a as MovementTypeBadge } from "./StatusBadge-Rc9ytUjg.js";
import { n as nanoid } from "./uid-DJhA8Ku_.js";
import { C as ChevronRight } from "./chevron-right-vSkelaXW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
];
const Download = createLucideIcon("download", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2", key: "aa7l1z" }],
  ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2", key: "4qcy5o" }],
  ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2", key: "6vwrx8" }],
  ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2", key: "ioqczr" }]
];
const Scan = createLucideIcon("scan", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5", key: "mtk2lu" }],
  ["path", { d: "M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5", key: "120jsl" }],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ["path", { d: "m18 22-3-3 3-3", key: "kgdoj7" }],
  ["path", { d: "m6 2 3 3-3 3", key: "1fnbkv" }]
];
const SwitchCamera = createLucideIcon("switch-camera", __iconNode);
const PAGE_SIZE = 50;
const MOVEMENT_TYPE_OPTIONS = [
  { value: MovementType.receiving, label: "Receiving" },
  { value: MovementType.transfer, label: "Transfer" },
  { value: MovementType.pick, label: "Pick" },
  { value: MovementType.adjustment, label: "Adjustment" },
  { value: MovementType.damage, label: "Damage" }
];
function formatTimestamp(ts) {
  const ms = Number(ts / 1000000n);
  if (ms === 0) return "—";
  return new Date(ms).toLocaleString(void 0, {
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}
function exportToCsv(rows) {
  const header = [
    "Timestamp",
    "Part No.",
    "Material Name",
    "From Location",
    "To Location",
    "Qty",
    "Type",
    "DN / Reason",
    "Person"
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
    m.user ?? ""
  ]);
  const csv = [header, ...lines].map(
    (row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `movements-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
function QRScannerModal({
  open,
  target,
  onScanned,
  onClose
}) {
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
  const handledRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (open) {
      handledRef.current = null;
      clearResults();
      startScanning();
    }
    return () => {
      stopScanning();
    };
  }, [open, clearResults, startScanning, stopScanning]);
  reactExports.useEffect(() => {
    if (!open || !target || qrResults.length === 0) return;
    const latest = qrResults[0];
    if (handledRef.current === latest.data + latest.timestamp) return;
    handledRef.current = latest.data + latest.timestamp;
    onScanned(target, latest.data);
  }, [qrResults, open, target, onScanned]);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const fieldLabel = target === "partNo" ? "Part No." : "DN No.";
  if (!open) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-sm p-0 overflow-hidden gap-0",
      "data-ocid": "qr-scanner-modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-4 pt-4 pb-3 border-b border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display tracking-tight flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "h-4 w-4 text-accent" }),
          "Scan ",
          fieldLabel
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full bg-black",
            style: { aspectRatio: "4/3" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "video",
                {
                  ref: videoRef,
                  className: "w-full h-full object-cover",
                  playsInline: true,
                  muted: true,
                  autoPlay: true
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvasRef, className: "hidden" }),
              isActive && !error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-48 h-48 relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br" })
              ] }) }),
              isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-accent animate-pulse", children: "Initializing camera…" }) }),
              error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center bg-black/80 gap-3 px-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-8 w-8 text-destructive" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-center text-foreground/80", children: error.message })
              ] }),
              isSupported === false && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center bg-black/80", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground text-center px-4", children: "Camera not supported on this device" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 bg-card border-t border-border flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: isScanning ? "Scanning…" : isLoading ? "Starting…" : error ? "Camera error" : "Ready" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            isMobile && isActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: switchCamera,
                disabled: isLoading,
                className: "h-7 w-7 p-0",
                "aria-label": "Switch camera",
                "data-ocid": "qr-switch-camera",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SwitchCamera, { className: "h-3.5 w-3.5" })
              }
            ),
            !isActive && canStartScanning && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: startScanning,
                disabled: isLoading,
                className: "h-7 gap-1.5 font-mono text-xs",
                "data-ocid": "qr-start-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "h-3.5 w-3.5" }),
                  "Start"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: onClose,
                className: "h-7 w-7 p-0",
                "aria-label": "Close scanner",
                "data-ocid": "qr-close-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] })
      ]
    }
  ) });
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
  list
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: id, children: [
      label,
      " ",
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id,
          placeholder,
          value,
          onChange: (e) => onChange(e.target.value),
          className: `font-mono text-xs flex-1 min-w-0 ${flashKey > 0 ? "scan-flash" : ""}`,
          "data-ocid": dataOcidInput,
          list,
          autoComplete: "off"
        },
        `flash-${flashKey}`
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: onScanClick,
          disabled: isScanning,
          className: "h-9 w-9 p-0 shrink-0 border-accent/40 text-accent hover:bg-accent/10 hover:text-accent disabled:opacity-40",
          "aria-label": `Scan ${label}`,
          "data-ocid": dataOcidScan,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scan, { className: "h-4 w-4" })
        }
      )
    ] })
  ] });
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
  onExport
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded border border-border bg-card p-3 space-y-3",
      "data-ocid": "movement-filters",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 flex-wrap", children: ["all", ...Object.values(MovementType)].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onTypeChange(t),
                className: `px-2.5 py-1 rounded font-mono text-[10px] font-semibold uppercase tracking-wider transition-smooth ${typeFilter === t ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`,
                "data-ocid": `type-filter-${t}`,
                children: t === "all" ? "All" : t
              },
              t
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground whitespace-nowrap", children: [
              totalFiltered.toLocaleString(),
              " records"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: onExport,
                className: "h-7 text-xs font-mono gap-1.5",
                "data-ocid": "export-csv-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                  "Export CSV"
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "SKU / Part No.",
              value: skuFilter,
              onChange: (e) => onSkuChange(e.target.value),
              className: "h-7 w-36 font-mono text-xs",
              "data-ocid": "sku-filter-input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: zoneFilter, onValueChange: onZoneChange, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "h-7 w-36 font-mono text-xs",
                "data-ocid": "zone-filter-select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "All Zones" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", className: "font-mono text-xs", children: "All Zones" }),
              zones.map((z) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: z, className: "font-mono text-xs", children: z }, z))
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: "From" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: dateFrom,
                onChange: (e) => onDateFromChange(e.target.value),
                className: "h-7 w-36 font-mono text-xs",
                "data-ocid": "date-from-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground uppercase tracking-wider", children: "To" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "date",
                value: dateTo,
                onChange: (e) => onDateToChange(e.target.value),
                className: "h-7 w-36 font-mono text-xs",
                "data-ocid": "date-to-input"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function MovementsTable({ rows }) {
  if (rows.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-3 rounded border border-border bg-card",
        "data-ocid": "movements-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MoveRight, { className: "h-10 w-10 text-muted-foreground/25" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-xs text-muted-foreground uppercase tracking-widest", children: "No movements match the current filters" })
        ]
      }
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
    { key: "person", label: "Person", cls: "w-28" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded border border-border bg-card overflow-hidden",
      "data-ocid": "movements-table",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/40 sticky top-0", children: cols.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: `px-3 py-2.5 text-left font-mono text-[9px] font-bold uppercase tracking-widest text-muted-foreground ${c.cls}`,
            children: c.label
          },
          c.key
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `border-b border-border last:border-0 hover:bg-accent/5 transition-colors ${i % 2 === 0 ? "" : "bg-muted/5"}`,
            "data-ocid": `movement-row-${m.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-muted-foreground whitespace-nowrap", children: formatTimestamp(m.timestamp) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-foreground font-semibold whitespace-nowrap", children: m.materialSku }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[180px]", children: m.materialSku }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-muted-foreground whitespace-nowrap", children: m.fromLocation || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-foreground whitespace-nowrap", children: m.toLocation || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-right text-foreground font-bold tabular-nums", children: m.qty.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MovementTypeBadge, { type: m.movementType }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[120px]", children: m.reasonCode || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2.5 font-mono text-[11px] text-muted-foreground truncate max-w-[100px]", children: m.user || "—" })
            ]
          },
          m.id
        )) })
      ] }) })
    }
  );
}
function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPrev,
  onNext
}) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between py-2",
      "data-ocid": "movements-pagination",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground", children: totalItems === 0 ? "No records" : `Showing ${start}–${end} of ${totalItems.toLocaleString()}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              disabled: page <= 1,
              onClick: onPrev,
              className: "h-7 w-7 p-0",
              "aria-label": "Previous page",
              "data-ocid": "pagination-prev",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono text-[10px] text-muted-foreground px-2 tabular-nums", children: [
            page,
            " / ",
            totalPages || 1
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              disabled: page >= totalPages,
              onClick: onNext,
              className: "h-7 w-7 p-0",
              "aria-label": "Next page",
              "data-ocid": "pagination-next",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ]
    }
  );
}
const EMPTY_FORM = {
  partNo: "",
  dnNo: "",
  fromLocation: "",
  toLocation: "",
  qty: "",
  movementType: MovementType.transfer,
  personName: ""
};
function RecordMovementDialog({
  open,
  onClose,
  skuOptions,
  onSubmit,
  isPending
}) {
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [scanTarget, setScanTarget] = reactExports.useState(null);
  const [scannerOpen, setScannerOpen] = reactExports.useState(false);
  const [partNoFlash, setPartNoFlash] = reactExports.useState(0);
  const [dnNoFlash, setDnNoFlash] = reactExports.useState(0);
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
  const openScanner = (target) => {
    setScanTarget(target);
    setScannerOpen(true);
  };
  const handleScanned = reactExports.useCallback((target, value) => {
    setScannerOpen(false);
    setScanTarget(null);
    setForm((f) => ({ ...f, [target]: value }));
    if (target === "partNo") setPartNoFlash((k) => k + 1);
    if (target === "dnNo") setDnNoFlash((k) => k + 1);
  }, []);
  const isValid = form.partNo.trim() && form.qty && Number(form.qty) > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: handleClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-lg",
        "data-ocid": "record-movement-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display tracking-tight", children: "Record Material Movement" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ScanField,
              {
                id: "mv-part-no",
                label: "Part No.",
                required: true,
                placeholder: "e.g. #825872",
                value: form.partNo,
                onChange: (v) => setForm((f) => ({ ...f, partNo: v })),
                onScanClick: () => openScanner("partNo"),
                isScanning: scannerOpen && scanTarget === "partNo",
                flashKey: partNoFlash,
                dataOcidInput: "mv-part-no-input",
                dataOcidScan: "mv-part-no-scan",
                list: "sku-list"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "sku-list", children: skuOptions.map((sku) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: sku }, sku)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ScanField,
              {
                id: "mv-dn-no",
                label: "DN No.",
                placeholder: "e.g. DN-2024-001",
                value: form.dnNo,
                onChange: (v) => setForm((f) => ({ ...f, dnNo: v })),
                onScanClick: () => openScanner("dnNo"),
                isScanning: scannerOpen && scanTarget === "dnNo",
                flashKey: dnNoFlash,
                dataOcidInput: "mv-dn-no-input",
                dataOcidScan: "mv-dn-no-scan"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mv-from", children: "From Location" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mv-from",
                  placeholder: "e.g. Zone-A / BIN-101",
                  value: form.fromLocation,
                  onChange: (e) => setForm((f) => ({ ...f, fromLocation: e.target.value })),
                  className: "font-mono text-xs",
                  "data-ocid": "mv-from-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mv-to", children: "New Location (To)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mv-to",
                  placeholder: "e.g. Zone-B / BIN-202",
                  value: form.toLocation,
                  onChange: (e) => setForm((f) => ({ ...f, toLocation: e.target.value })),
                  className: "font-mono text-xs",
                  "data-ocid": "mv-to-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "mv-qty", children: [
                "Qty Removed ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mv-qty",
                  type: "number",
                  min: "1",
                  placeholder: "0",
                  value: form.qty,
                  onChange: (e) => setForm((f) => ({ ...f, qty: e.target.value })),
                  className: "font-mono text-xs",
                  "data-ocid": "mv-qty-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mv-type", children: "Movement Type" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: form.movementType,
                  onValueChange: (v) => setForm((f) => ({ ...f, movementType: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "mv-type",
                        className: "font-mono text-xs",
                        "data-ocid": "mv-type-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MOVEMENT_TYPE_OPTIONS.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: o.value,
                        className: "font-mono text-xs",
                        children: o.label
                      },
                      o.value
                    )) })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mv-person", children: "Person Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mv-person",
                  placeholder: "Operator name",
                  value: form.personName,
                  onChange: (e) => setForm((f) => ({ ...f, personName: e.target.value })),
                  "data-ocid": "mv-person-input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: handleClose, children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleSubmit,
                disabled: isPending || !isValid,
                "data-ocid": "record-movement-submit",
                children: isPending ? "Recording…" : "Record Movement"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      QRScannerModal,
      {
        open: scannerOpen,
        target: scanTarget,
        onScanned: handleScanned,
        onClose: () => {
          setScannerOpen(false);
          setScanTarget(null);
        }
      }
    )
  ] });
}
function Movements() {
  const { data: movements = [], isLoading, error } = useMovements();
  const { data: materials = [] } = useMaterials();
  const { data: zones = [] } = useZones();
  const recordMovement = useRecordMovement();
  const { principalId } = useAuth();
  const [showDialog, setShowDialog] = reactExports.useState(false);
  const [typeFilter, setTypeFilter] = reactExports.useState("all");
  const [skuFilter, setSkuFilter] = reactExports.useState("");
  const [zoneFilter, setZoneFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const zoneNames = reactExports.useMemo(() => {
    const fromZones = zones.map((z) => z.name);
    const locationZones = movements.flatMap((m) => [m.fromLocation, m.toLocation]).filter(Boolean).map((loc) => loc.split("/")[0].trim()).filter(Boolean);
    return Array.from(/* @__PURE__ */ new Set([...fromZones, ...locationZones])).sort();
  }, [zones, movements]);
  const filtered = reactExports.useMemo(() => {
    const fromMs = dateFrom ? new Date(dateFrom).getTime() : null;
    const toMs = dateTo ? (/* @__PURE__ */ new Date(`${dateTo}T23:59:59`)).getTime() : null;
    return movements.filter(
      (m) => typeFilter === "all" ? true : m.movementType === typeFilter
    ).filter(
      (m) => skuFilter ? m.materialSku.toLowerCase().includes(skuFilter.toLowerCase()) : true
    ).filter((m) => {
      if (zoneFilter === "all") return true;
      const fromZone = (m.fromLocation ?? "").split("/")[0].trim();
      const toZone = (m.toLocation ?? "").split("/")[0].trim();
      return fromZone === zoneFilter || toZone === zoneFilter;
    }).filter((m) => {
      const ms = Number(m.timestamp / 1000000n);
      if (fromMs !== null && ms < fromMs) return false;
      if (toMs !== null && ms > toMs) return false;
      return true;
    }).sort((a, b) => Number(b.timestamp - a.timestamp));
  }, [movements, typeFilter, skuFilter, zoneFilter, dateFrom, dateTo]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );
  const handleTypeChange = (v) => {
    setTypeFilter(v);
    setPage(1);
  };
  const handleSkuChange = (v) => {
    setSkuFilter(v);
    setPage(1);
  };
  const handleZoneChange = (v) => {
    setZoneFilter(v);
    setPage(1);
  };
  const handleDateFromChange = (v) => {
    setDateFrom(v);
    setPage(1);
  };
  const handleDateToChange = (v) => {
    setDateTo(v);
    setPage(1);
  };
  const handleRecord = async (form) => {
    await recordMovement.mutateAsync({
      id: nanoid(),
      materialSku: form.partNo.trim(),
      fromLocation: form.fromLocation.trim(),
      toLocation: form.toLocation.trim(),
      qty: BigInt(form.qty),
      movementType: form.movementType,
      reasonCode: form.dnNo.trim(),
      user: form.personName.trim() || (principalId == null ? void 0 : principalId.slice(0, 12)) || "unknown"
    });
    setShowDialog(false);
  };
  const skuOptions = materials.map((m) => m.sku);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground tracking-tight", children: "Movement Log" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 font-mono", children: "Complete audit trail · Part No · DN No · Location · Person · Qty" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: () => setShowDialog(true),
          className: "gap-1.5",
          "data-ocid": "record-movement-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "Record Movement"
          ]
        }
      )
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {}),
    error instanceof Error && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorAlert, { error }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterBar,
      {
        typeFilter,
        onTypeChange: handleTypeChange,
        skuFilter,
        onSkuChange: handleSkuChange,
        zoneFilter,
        onZoneChange: handleZoneChange,
        dateFrom,
        onDateFromChange: handleDateFromChange,
        dateTo,
        onDateToChange: handleDateToChange,
        zones: zoneNames,
        totalFiltered: filtered.length,
        onExport: () => exportToCsv(filtered)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(MovementsTable, { rows: pageRows }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Pagination,
      {
        page: safePage,
        totalPages,
        totalItems: filtered.length,
        pageSize: PAGE_SIZE,
        onPrev: () => setPage((p) => Math.max(1, p - 1)),
        onNext: () => setPage((p) => Math.min(totalPages, p + 1))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RecordMovementDialog,
      {
        open: showDialog,
        onClose: () => setShowDialog(false),
        skuOptions,
        principalId,
        onSubmit: handleRecord,
        isPending: recordMovement.isPending
      }
    )
  ] });
}
export {
  Movements as default
};
