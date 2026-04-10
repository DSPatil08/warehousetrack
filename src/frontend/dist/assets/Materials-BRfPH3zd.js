import { r as reactExports, j as jsxRuntimeExports, P as PageLoader, B as Button, E as ErrorAlert, C as ClipboardList } from "./index-DCfR8W59.js";
import { P as Plus, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, L as Label, d as DialogFooter } from "./label-A0vhaDD4.js";
import { g as useMaterials, w as useCreateMaterial, x as useUpdateMaterial, y as MaterialStatus, I as Input } from "./useBackend-C43myi-0.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CScRxemU.js";
import { M as MaterialStatusBadge } from "./StatusBadge-Rc9ytUjg.js";
import { S as Search } from "./search-BIjpjxMH.js";
const statusOptions = [
  { value: MaterialStatus.available, label: "Available" },
  { value: MaterialStatus.reserved, label: "Reserved" },
  { value: MaterialStatus.damaged, label: "Damaged" }
];
function Materials() {
  const { data: materials = [], isLoading, error } = useMaterials();
  const createMaterial = useCreateMaterial();
  const updateMaterial = useUpdateMaterial();
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState(
    "all"
  );
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState(null);
  const [createForm, setCreateForm] = reactExports.useState({
    sku: "",
    name: "",
    description: "",
    quantity: "",
    unitOfMeasure: "Unit",
    status: MaterialStatus.available
  });
  const [editForm, setEditForm] = reactExports.useState({
    name: "",
    description: "",
    quantity: "",
    unitOfMeasure: "",
    status: MaterialStatus.available
  });
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoader, {});
  const errorMsg = error instanceof Error ? error : null;
  const filtered = materials.filter((m) => statusFilter === "all" ? true : m.status === statusFilter).filter(
    (m) => search ? m.sku.toLowerCase().includes(search.toLowerCase()) || m.name.toLowerCase().includes(search.toLowerCase()) : true
  );
  const handleCreate = async () => {
    if (!createForm.sku.trim() || !createForm.name.trim()) return;
    await createMaterial.mutateAsync({
      sku: createForm.sku.trim(),
      name: createForm.name.trim(),
      description: createForm.description.trim(),
      quantity: BigInt(createForm.quantity || "0"),
      unitOfMeasure: createForm.unitOfMeasure.trim() || "Unit",
      status: createForm.status
    });
    setCreateForm({
      sku: "",
      name: "",
      description: "",
      quantity: "",
      unitOfMeasure: "Unit",
      status: MaterialStatus.available
    });
    setShowCreate(false);
  };
  const openEdit = (m) => {
    setEditTarget(m);
    setEditForm({
      name: m.name,
      description: m.description,
      quantity: m.quantity.toString(),
      unitOfMeasure: m.unitOfMeasure,
      status: m.status
    });
  };
  const handleEdit = async () => {
    if (!editTarget) return;
    await updateMaterial.mutateAsync({
      sku: editTarget.sku,
      name: editForm.name || void 0,
      description: editForm.description || void 0,
      quantity: editForm.quantity ? BigInt(editForm.quantity) : void 0,
      unitOfMeasure: editForm.unitOfMeasure || void 0,
      status: editForm.status
    });
    setEditTarget(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Materials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Inventory catalog with real-time quantity tracking" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: () => setShowCreate(true),
          "data-ocid": "create-material-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
            "Add Material"
          ]
        }
      )
    ] }),
    errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorAlert, { error: errorMsg }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 flex-wrap",
        "data-ocid": "material-filters",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search SKU or name…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "h-8 pl-8 w-48 font-mono text-xs",
                "data-ocid": "material-search-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [
            "all",
            MaterialStatus.available,
            MaterialStatus.reserved,
            MaterialStatus.damaged
          ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setStatusFilter(s),
              className: `px-2.5 py-1 rounded font-mono text-[10px] font-semibold uppercase tracking-wider transition-smooth ${statusFilter === s ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`,
              children: s === "all" ? "All" : s
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto font-mono text-xs text-muted-foreground", children: [
            filtered.length,
            " items"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "rounded border border-border bg-card overflow-hidden",
        "data-ocid": "materials-table",
        children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3",
            "data-ocid": "materials-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-10 w-10 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No materials found" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border bg-muted/30 sticky top-0", children: [
            "SKU / Part No.",
            "Name",
            "Description",
            "Qty",
            "UOM",
            "Status",
            ""
          ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "th",
            {
              className: "px-4 py-2.5 text-left font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground last:text-right",
              children: h
            },
            h
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: `border-b border-border hover:bg-muted/20 transition-colors ${i % 2 === 0 ? "" : "bg-muted/5"}`,
              "data-ocid": `material-row-${m.sku}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs font-semibold text-foreground", children: m.sku }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-foreground font-medium truncate max-w-[200px]", children: m.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground truncate max-w-[200px]", children: m.description || "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-sm font-bold text-right text-foreground", children: m.quantity.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground text-center", children: m.unitOfMeasure }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MaterialStatusBadge, { status: m.status }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => openEdit(m),
                    className: "font-mono text-xs text-muted-foreground hover:text-accent transition-colors",
                    "data-ocid": `edit-${m.sku}`,
                    children: "Edit"
                  }
                ) })
              ]
            },
            m.sku
          )) })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showCreate, onOpenChange: setShowCreate, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "sm:max-w-lg",
        "data-ocid": "create-material-dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add Material" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-sku", children: "SKU / Part No." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mat-sku",
                  placeholder: "e.g. #825872",
                  value: createForm.sku,
                  onChange: (e) => setCreateForm((f) => ({ ...f, sku: e.target.value })),
                  className: "font-mono",
                  "data-ocid": "mat-sku-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-name", children: "Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mat-name",
                  placeholder: "Material name",
                  value: createForm.name,
                  onChange: (e) => setCreateForm((f) => ({ ...f, name: e.target.value })),
                  "data-ocid": "mat-name-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-desc", children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mat-desc",
                  placeholder: "Optional description",
                  value: createForm.description,
                  onChange: (e) => setCreateForm((f) => ({ ...f, description: e.target.value })),
                  "data-ocid": "mat-desc-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-qty", children: "Initial Quantity" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mat-qty",
                  type: "number",
                  min: "0",
                  placeholder: "0",
                  value: createForm.quantity,
                  onChange: (e) => setCreateForm((f) => ({ ...f, quantity: e.target.value })),
                  className: "font-mono",
                  "data-ocid": "mat-qty-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-uom", children: "Unit of Measure" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "mat-uom",
                  placeholder: "Unit / Kg / Pcs",
                  value: createForm.unitOfMeasure,
                  onChange: (e) => setCreateForm((f) => ({
                    ...f,
                    unitOfMeasure: e.target.value
                  })),
                  "data-ocid": "mat-uom-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "mat-status", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: createForm.status,
                  onValueChange: (v) => setCreateForm((f) => ({ ...f, status: v })),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        id: "mat-status",
                        className: "font-mono",
                        "data-ocid": "mat-status-select",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: statusOptions.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectItem,
                      {
                        value: o.value,
                        className: "font-mono",
                        children: o.label
                      },
                      o.value
                    )) })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setShowCreate(false),
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                onClick: handleCreate,
                disabled: createMaterial.isPending || !createForm.sku.trim() || !createForm.name.trim(),
                "data-ocid": "create-material-submit",
                children: createMaterial.isPending ? "Adding…" : "Add Material"
              }
            )
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!editTarget, onOpenChange: () => setEditTarget(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", "data-ocid": "edit-material-dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display", children: [
        "Edit Material —",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-accent", children: editTarget == null ? void 0 : editTarget.sku })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-name", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-name",
              value: editForm.name,
              onChange: (e) => setEditForm((f) => ({ ...f, name: e.target.value })),
              "data-ocid": "edit-name-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-qty", children: "Quantity" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-qty",
              type: "number",
              min: "0",
              value: editForm.quantity,
              onChange: (e) => setEditForm((f) => ({ ...f, quantity: e.target.value })),
              className: "font-mono",
              "data-ocid": "edit-qty-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-desc", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-desc",
              value: editForm.description,
              onChange: (e) => setEditForm((f) => ({ ...f, description: e.target.value })),
              "data-ocid": "edit-desc-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-uom", children: "Unit of Measure" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "edit-uom",
              value: editForm.unitOfMeasure,
              onChange: (e) => setEditForm((f) => ({ ...f, unitOfMeasure: e.target.value })),
              "data-ocid": "edit-uom-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "edit-status", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: editForm.status,
              onValueChange: (v) => setEditForm((f) => ({ ...f, status: v })),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "edit-status",
                    className: "font-mono",
                    "data-ocid": "edit-status-select",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: statusOptions.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectItem,
                  {
                    value: o.value,
                    className: "font-mono",
                    children: o.label
                  },
                  o.value
                )) })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => setEditTarget(null),
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: handleEdit,
            disabled: updateMaterial.isPending,
            "data-ocid": "edit-material-submit",
            children: updateMaterial.isPending ? "Saving…" : "Save Changes"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Materials as default
};
