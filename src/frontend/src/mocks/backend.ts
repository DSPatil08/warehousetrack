import type { backendInterface, MaterialStatus, MaterialView, MovementType, Movement, DashboardStats, ReceiptView, BinView, ZoneView, UserRole } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleMovements: Movement[] = [
  {
    id: "mv-001",
    qty: BigInt(50),
    reasonCode: "TRANSFER",
    user: "John Smith",
    toLocation: "BIN-205",
    movementType: "transfer" as unknown as MovementType,
    materialSku: "#825872",
    fromLocation: "BIN-202",
    timestamp: now,
  },
  {
    id: "mv-002",
    qty: BigInt(100),
    reasonCode: "RECEIVING",
    user: "Jane Doe",
    toLocation: "BIN-202",
    movementType: "receiving" as unknown as MovementType,
    materialSku: "#318088",
    fromLocation: "DOCK-1",
    timestamp: now - BigInt(3600_000_000_000),
  },
  {
    id: "mv-003",
    qty: BigInt(20),
    reasonCode: "DAMAGE",
    user: "Mike Johnson",
    toLocation: "DAMAGE-ZONE",
    movementType: "damage" as unknown as MovementType,
    materialSku: "#218690",
    fromLocation: "BIN-203",
    timestamp: now - BigInt(7200_000_000_000),
  },
];

const sampleMaterials: MaterialView[] = [
  {
    sku: "#825872",
    status: "available" as unknown as MaterialStatus,
    unitOfMeasure: "Unit",
    name: "Smart Lowry Electric",
    description: "Electronic component for assembly line",
    quantity: BigInt(300),
  },
  {
    sku: "#318088",
    status: "available" as unknown as MaterialStatus,
    unitOfMeasure: "Unit",
    name: "Fresh Danite Eons 2",
    description: "Industrial raw material",
    quantity: BigInt(75),
  },
  {
    sku: "#218690",
    status: "damaged" as unknown as MaterialStatus,
    unitOfMeasure: "Unit",
    name: "Fresh Donne Lena 1",
    description: "Partially received, pending inspection",
    quantity: BigInt(200),
  },
  {
    sku: "#820081",
    status: "available" as unknown as MaterialStatus,
    unitOfMeasure: "Unit",
    name: "Smart Lainy Vovet",
    description: "Bulk storage item",
    quantity: BigInt(300),
  },
  {
    sku: "#815872",
    status: "reserved" as unknown as MaterialStatus,
    unitOfMeasure: "Unit",
    name: "Telemittroin Consinitor",
    description: "Reserved for production run",
    quantity: BigInt(30),
  },
];

const sampleZones: ZoneView[] = [
  { id: "zone-A", name: "Zone A - Receiving", description: "Main receiving dock area", capacityLimit: BigInt(1000) },
  { id: "zone-B", name: "Zone B - Storage", description: "Primary bulk storage zone", capacityLimit: BigInt(5000) },
  { id: "zone-C", name: "Zone C - Dispatch", description: "Outbound dispatch staging area", capacityLimit: BigInt(800) },
];

const sampleBins: BinView[] = [
  { id: "bin-202", currentItems: BigInt(100), code: "BIN-202", capacity: BigInt(500), zoneId: "zone-A" },
  { id: "bin-203", currentItems: BigInt(200), code: "BIN-203", capacity: BigInt(500), zoneId: "zone-A" },
  { id: "bin-204", currentItems: BigInt(330), code: "BIN-204", capacity: BigInt(500), zoneId: "zone-B" },
  { id: "bin-205", currentItems: BigInt(75),  code: "BIN-205", capacity: BigInt(500), zoneId: "zone-B" },
  { id: "bin-106", currentItems: BigInt(200), code: "BIN-106", capacity: BigInt(300), zoneId: "zone-C" },
];

const sampleReceipts: ReceiptView[] = [
  {
    id: "rcpt-001",
    status: "completed" as unknown as import("../backend").ReceiptStatus,
    lineItems: [
      { id: "li-001", sku: "#825872", targetBinId: "bin-202", description: "Smart Lowry Electric", qtyReceived: BigInt(100), qtyExpected: BigInt(300), condition: "Good" },
      { id: "li-002", sku: "#318088", targetBinId: "bin-205", description: "Fresh Danite Eons 2", qtyReceived: BigInt(75), qtyExpected: BigInt(35), condition: "Good" },
    ],
    date: now - BigInt(86400_000_000_000),
    poNumber: "2010035",
  },
  {
    id: "rcpt-002",
    status: "inProgress" as unknown as import("../backend").ReceiptStatus,
    lineItems: [
      { id: "li-003", sku: "#218690", targetBinId: "bin-203", description: "Fresh Donne Lena 1", qtyReceived: BigInt(200), qtyExpected: BigInt(200), condition: "Damaged" },
    ],
    date: now,
    poNumber: "2010027",
  },
  {
    id: "rcpt-003",
    status: "pending" as unknown as import("../backend").ReceiptStatus,
    lineItems: [],
    date: now - BigInt(3600_000_000_000),
    poNumber: "2010053",
  },
];

const dashboardStats: DashboardStats = {
  recentActivity: sampleMovements,
  totalMaterials: BigInt(sampleMaterials.length),
  totalQuantity: BigInt(905),
  binsCount: BigInt(sampleBins.length),
  zonesCount: BigInt(sampleZones.length),
};

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  addReceiptLineItem: async () => true,
  assignCallerUserRole: async () => undefined,
  completeReceipt: async () => true,
  createBin: async () => true,
  createMaterial: async () => true,
  createReceipt: async () => true,
  createZone: async () => true,
  getBins: async () => sampleBins,
  getBinsByZone: async (_zoneId) => sampleBins.filter(b => b.zoneId === _zoneId),
  getCallerUserRole: async () => "admin" as unknown as UserRole,
  getDashboardStats: async () => dashboardStats,
  getMaterialBySku: async (sku) => sampleMaterials.find(m => m.sku === sku) ?? null,
  getMaterials: async () => sampleMaterials,
  getMovements: async () => sampleMovements,
  getMovementsByMaterial: async (sku) => sampleMovements.filter(m => m.materialSku === sku),
  getMovementsByZone: async () => sampleMovements,
  getReceiptById: async (id) => sampleReceipts.find(r => r.id === id) ?? null,
  getReceipts: async () => sampleReceipts,
  getSampleData: async () => undefined,
  getZones: async () => sampleZones,
  isCallerAdmin: async () => true,
  recordMovement: async () => undefined,
  updateBin: async () => true,
  updateMaterial: async () => true,
  updateReceipt: async () => true,
  updateReceiptLineItem: async () => true,
  updateZone: async () => true,
};
