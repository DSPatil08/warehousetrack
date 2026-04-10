import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  BinView,
  DashboardStats,
  MaterialView,
  Movement,
  ReceiptView,
  ZoneView,
} from "../backend";
import { MaterialStatus, MovementType, ReceiptStatus } from "../backend";

export { MaterialStatus, MovementType, ReceiptStatus };

function useBackendActor() {
  return useActor(createActor);
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export function useDashboardStats() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<DashboardStats>({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

// ─── Materials ────────────────────────────────────────────────────────────────
export function useMaterials() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MaterialView[]>({
    queryKey: ["materials"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getMaterials();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMaterialBySku(sku: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<MaterialView | null>({
    queryKey: ["material", sku],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getMaterialBySku(sku);
    },
    enabled: !!actor && !isFetching && !!sku,
  });
}

export function useCreateMaterial() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      sku: string;
      name: string;
      description: string;
      quantity: bigint;
      unitOfMeasure: string;
      status: MaterialStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createMaterial(
        args.sku,
        args.name,
        args.description,
        args.quantity,
        args.unitOfMeasure,
        args.status,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["materials"] }),
  });
}

export function useUpdateMaterial() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      sku: string;
      name?: string;
      description?: string;
      quantity?: bigint;
      unitOfMeasure?: string;
      status?: MaterialStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateMaterial(
        args.sku,
        args.name ?? null,
        args.description ?? null,
        args.quantity ?? null,
        args.unitOfMeasure ?? null,
        args.status ?? null,
      );
    },
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({ queryKey: ["material", vars.sku] }),
  });
}

// ─── Zones ────────────────────────────────────────────────────────────────────
export function useZones() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ZoneView[]>({
    queryKey: ["zones"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getZones();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateZone() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      name: string;
      description: string;
      capacityLimit: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createZone(
        args.id,
        args.name,
        args.description,
        args.capacityLimit,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["zones"] }),
  });
}

// ─── Bins ─────────────────────────────────────────────────────────────────────
export function useBins() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<BinView[]>({
    queryKey: ["bins"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getBins();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBinsByZone(zoneId: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<BinView[]>({
    queryKey: ["bins", zoneId],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getBinsByZone(zoneId);
    },
    enabled: !!actor && !isFetching && !!zoneId,
  });
}

export function useCreateBin() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      code: string;
      zoneId: string;
      capacity: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createBin(args.id, args.code, args.zoneId, args.capacity);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bins"] }),
  });
}

// ─── Receipts ─────────────────────────────────────────────────────────────────
export function useReceipts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ReceiptView[]>({
    queryKey: ["receipts"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getReceipts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReceiptById(id: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ReceiptView | null>({
    queryKey: ["receipt", id],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getReceiptById(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateReceipt() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: { id: string; poNumber: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createReceipt(args.id, args.poNumber);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["receipts"] }),
  });
}

export function useAddReceiptLineItem() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      receiptId: string;
      lineItemId: string;
      sku: string;
      description: string;
      qtyExpected: bigint;
      condition: string;
      targetBinId: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addReceiptLineItem(
        args.receiptId,
        args.lineItemId,
        args.sku,
        args.description,
        args.qtyExpected,
        args.condition,
        args.targetBinId,
      );
    },
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({ queryKey: ["receipt", vars.receiptId] }),
  });
}

export function useUpdateReceiptLineItem() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      receiptId: string;
      lineItemId: string;
      qtyReceived?: bigint;
      condition?: string;
      targetBinId?: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateReceiptLineItem(
        args.receiptId,
        args.lineItemId,
        args.qtyReceived ?? null,
        args.condition ?? null,
        args.targetBinId ?? null,
      );
    },
    onSuccess: (_d, vars) =>
      qc.invalidateQueries({ queryKey: ["receipt", vars.receiptId] }),
  });
}

export function useCompleteReceipt() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.completeReceipt(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["receipts"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

// ─── Movements ────────────────────────────────────────────────────────────────
export function useMovements() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Movement[]>({
    queryKey: ["movements"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getMovements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMovementsByMaterial(sku: string) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Movement[]>({
    queryKey: ["movements", "material", sku],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getMovementsByMaterial(sku);
    },
    enabled: !!actor && !isFetching && !!sku,
  });
}

export function useRecordMovement() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: string;
      materialSku: string;
      fromLocation: string;
      toLocation: string;
      qty: bigint;
      movementType: MovementType;
      reasonCode: string;
      user: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordMovement(
        args.id,
        args.materialSku,
        args.fromLocation,
        args.toLocation,
        args.qty,
        args.movementType,
        args.reasonCode,
        args.user,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["movements"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
      qc.invalidateQueries({ queryKey: ["materials"] });
    },
  });
}

// ─── Sample Data ──────────────────────────────────────────────────────────────
export function useGetSampleData() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getSampleData();
    },
    onSuccess: () => qc.invalidateQueries(),
  });
}
