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
import { ClipboardList, Plus, Search } from "lucide-react";
import { useState } from "react";
import type { MaterialView } from "../backend.d.ts";
import { ErrorAlert } from "../components/ErrorBoundary";
import { PageLoader } from "../components/LoadingSpinner";
import { MaterialStatusBadge } from "../components/StatusBadge";
import {
  MaterialStatus,
  useCreateMaterial,
  useMaterials,
  useUpdateMaterial,
} from "../hooks/useBackend";

const statusOptions = [
  { value: MaterialStatus.available, label: "Available" },
  { value: MaterialStatus.reserved, label: "Reserved" },
  { value: MaterialStatus.damaged, label: "Damaged" },
];

export default function Materials() {
  const { data: materials = [], isLoading, error } = useMaterials();
  const createMaterial = useCreateMaterial();
  const updateMaterial = useUpdateMaterial();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | MaterialStatus>(
    "all",
  );
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState<MaterialView | null>(null);

  const [createForm, setCreateForm] = useState({
    sku: "",
    name: "",
    description: "",
    quantity: "",
    unitOfMeasure: "Unit",
    status: MaterialStatus.available as MaterialStatus,
  });

  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    quantity: "",
    unitOfMeasure: "",
    status: MaterialStatus.available as MaterialStatus,
  });

  if (isLoading) return <PageLoader />;

  const errorMsg = error instanceof Error ? error : null;

  const filtered = materials
    .filter((m) => (statusFilter === "all" ? true : m.status === statusFilter))
    .filter((m) =>
      search
        ? m.sku.toLowerCase().includes(search.toLowerCase()) ||
          m.name.toLowerCase().includes(search.toLowerCase())
        : true,
    );

  const handleCreate = async () => {
    if (!createForm.sku.trim() || !createForm.name.trim()) return;
    await createMaterial.mutateAsync({
      sku: createForm.sku.trim(),
      name: createForm.name.trim(),
      description: createForm.description.trim(),
      quantity: BigInt(createForm.quantity || "0"),
      unitOfMeasure: createForm.unitOfMeasure.trim() || "Unit",
      status: createForm.status,
    });
    setCreateForm({
      sku: "",
      name: "",
      description: "",
      quantity: "",
      unitOfMeasure: "Unit",
      status: MaterialStatus.available,
    });
    setShowCreate(false);
  };

  const openEdit = (m: MaterialView) => {
    setEditTarget(m);
    setEditForm({
      name: m.name,
      description: m.description,
      quantity: m.quantity.toString(),
      unitOfMeasure: m.unitOfMeasure,
      status: m.status,
    });
  };

  const handleEdit = async () => {
    if (!editTarget) return;
    await updateMaterial.mutateAsync({
      sku: editTarget.sku,
      name: editForm.name || undefined,
      description: editForm.description || undefined,
      quantity: editForm.quantity ? BigInt(editForm.quantity) : undefined,
      unitOfMeasure: editForm.unitOfMeasure || undefined,
      status: editForm.status,
    });
    setEditTarget(null);
  };

  return (
    <div className="p-4 md:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-bold text-foreground">
            Materials
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Inventory catalog with real-time quantity tracking
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setShowCreate(true)}
          data-ocid="create-material-btn"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          Add Material
        </Button>
      </div>

      {errorMsg && <ErrorAlert error={errorMsg} />}

      {/* Filters */}
      <div
        className="flex items-center gap-3 flex-wrap"
        data-ocid="material-filters"
      >
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder="Search SKU or name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-8 pl-8 w-48 font-mono text-xs"
            data-ocid="material-search-input"
          />
        </div>
        <div className="flex gap-1">
          {(
            [
              "all",
              MaterialStatus.available,
              MaterialStatus.reserved,
              MaterialStatus.damaged,
            ] as const
          ).map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-2.5 py-1 rounded font-mono text-[10px] font-semibold uppercase tracking-wider transition-smooth ${statusFilter === s ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
            >
              {s === "all" ? "All" : s}
            </button>
          ))}
        </div>
        <span className="ml-auto font-mono text-xs text-muted-foreground">
          {filtered.length} items
        </span>
      </div>

      {/* Table */}
      <div
        className="rounded border border-border bg-card overflow-hidden"
        data-ocid="materials-table"
      >
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 gap-3"
            data-ocid="materials-empty"
          >
            <ClipboardList className="h-10 w-10 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">No materials found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/30 sticky top-0">
                  {[
                    "SKU / Part No.",
                    "Name",
                    "Description",
                    "Qty",
                    "UOM",
                    "Status",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-2.5 text-left font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground last:text-right"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((m, i) => (
                  <tr
                    key={m.sku}
                    className={`border-b border-border hover:bg-muted/20 transition-colors ${i % 2 === 0 ? "" : "bg-muted/5"}`}
                    data-ocid={`material-row-${m.sku}`}
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-foreground">
                      {m.sku}
                    </td>
                    <td className="px-4 py-3 text-sm text-foreground font-medium truncate max-w-[200px]">
                      {m.name}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground truncate max-w-[200px]">
                      {m.description || "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-sm font-bold text-right text-foreground">
                      {m.quantity.toString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground text-center">
                      {m.unitOfMeasure}
                    </td>
                    <td className="px-4 py-3">
                      <MaterialStatusBadge status={m.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(m)}
                        className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
                        data-ocid={`edit-${m.sku}`}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent
          className="sm:max-w-lg"
          data-ocid="create-material-dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Add Material</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="mat-sku">SKU / Part No.</Label>
              <Input
                id="mat-sku"
                placeholder="e.g. #825872"
                value={createForm.sku}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, sku: e.target.value }))
                }
                className="font-mono"
                data-ocid="mat-sku-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mat-name">Name</Label>
              <Input
                id="mat-name"
                placeholder="Material name"
                value={createForm.name}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="mat-name-input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="mat-desc">Description</Label>
              <Input
                id="mat-desc"
                placeholder="Optional description"
                value={createForm.description}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, description: e.target.value }))
                }
                data-ocid="mat-desc-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mat-qty">Initial Quantity</Label>
              <Input
                id="mat-qty"
                type="number"
                min="0"
                placeholder="0"
                value={createForm.quantity}
                onChange={(e) =>
                  setCreateForm((f) => ({ ...f, quantity: e.target.value }))
                }
                className="font-mono"
                data-ocid="mat-qty-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="mat-uom">Unit of Measure</Label>
              <Input
                id="mat-uom"
                placeholder="Unit / Kg / Pcs"
                value={createForm.unitOfMeasure}
                onChange={(e) =>
                  setCreateForm((f) => ({
                    ...f,
                    unitOfMeasure: e.target.value,
                  }))
                }
                data-ocid="mat-uom-input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="mat-status">Status</Label>
              <Select
                value={createForm.status}
                onValueChange={(v) =>
                  setCreateForm((f) => ({ ...f, status: v as MaterialStatus }))
                }
              >
                <SelectTrigger
                  id="mat-status"
                  className="font-mono"
                  data-ocid="mat-status-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((o) => (
                    <SelectItem
                      key={o.value}
                      value={o.value}
                      className="font-mono"
                    >
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleCreate}
              disabled={
                createMaterial.isPending ||
                !createForm.sku.trim() ||
                !createForm.name.trim()
              }
              data-ocid="create-material-submit"
            >
              {createMaterial.isPending ? "Adding…" : "Add Material"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editTarget} onOpenChange={() => setEditTarget(null)}>
        <DialogContent className="sm:max-w-lg" data-ocid="edit-material-dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              Edit Material —{" "}
              <span className="font-mono text-accent">{editTarget?.sku}</span>
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-name">Name</Label>
              <Input
                id="edit-name"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="edit-name-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-qty">Quantity</Label>
              <Input
                id="edit-qty"
                type="number"
                min="0"
                value={editForm.quantity}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, quantity: e.target.value }))
                }
                className="font-mono"
                data-ocid="edit-qty-input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="edit-desc">Description</Label>
              <Input
                id="edit-desc"
                value={editForm.description}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, description: e.target.value }))
                }
                data-ocid="edit-desc-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-uom">Unit of Measure</Label>
              <Input
                id="edit-uom"
                value={editForm.unitOfMeasure}
                onChange={(e) =>
                  setEditForm((f) => ({ ...f, unitOfMeasure: e.target.value }))
                }
                data-ocid="edit-uom-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-status">Status</Label>
              <Select
                value={editForm.status}
                onValueChange={(v) =>
                  setEditForm((f) => ({ ...f, status: v as MaterialStatus }))
                }
              >
                <SelectTrigger
                  id="edit-status"
                  className="font-mono"
                  data-ocid="edit-status-select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((o) => (
                    <SelectItem
                      key={o.value}
                      value={o.value}
                      className="font-mono"
                    >
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditTarget(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleEdit}
              disabled={updateMaterial.isPending}
              data-ocid="edit-material-submit"
            >
              {updateMaterial.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
