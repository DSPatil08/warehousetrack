import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DashboardStats {
    recentActivity: Array<Movement>;
    totalMaterials: bigint;
    totalQuantity: bigint;
    binsCount: bigint;
    zonesCount: bigint;
}
export type Timestamp = bigint;
export interface ReceiptLineItemView {
    id: string;
    sku: string;
    targetBinId: string;
    description: string;
    qtyReceived: bigint;
    qtyExpected: bigint;
    condition: string;
}
export interface Movement {
    id: string;
    qty: bigint;
    reasonCode: string;
    user: string;
    toLocation: string;
    movementType: MovementType;
    materialSku: string;
    fromLocation: string;
    timestamp: Timestamp;
}
export interface BinView {
    id: string;
    currentItems: bigint;
    code: string;
    capacity: bigint;
    zoneId: string;
}
export interface ZoneView {
    id: string;
    name: string;
    description: string;
    capacityLimit: bigint;
}
export interface MaterialView {
    sku: string;
    status: MaterialStatus;
    unitOfMeasure: string;
    name: string;
    description: string;
    quantity: bigint;
}
export interface ReceiptView {
    id: string;
    status: ReceiptStatus;
    lineItems: Array<ReceiptLineItemView>;
    date: Timestamp;
    poNumber: string;
}
export enum MaterialStatus {
    damaged = "damaged",
    reserved = "reserved",
    available = "available"
}
export enum MovementType {
    adjustment = "adjustment",
    damage = "damage",
    pick = "pick",
    receiving = "receiving",
    transfer = "transfer"
}
export enum ReceiptStatus {
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addReceiptLineItem(receiptId: string, lineItemId: string, sku: string, description: string, qtyExpected: bigint, condition: string, targetBinId: string): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    completeReceipt(id: string): Promise<boolean>;
    createBin(id: string, code: string, zoneId: string, capacity: bigint): Promise<boolean>;
    createMaterial(sku: string, name: string, description: string, quantity: bigint, unitOfMeasure: string, status: MaterialStatus): Promise<boolean>;
    createReceipt(id: string, poNumber: string): Promise<boolean>;
    createZone(id: string, name: string, description: string, capacityLimit: bigint): Promise<boolean>;
    getBins(): Promise<Array<BinView>>;
    getBinsByZone(zoneId: string): Promise<Array<BinView>>;
    getCallerUserRole(): Promise<UserRole>;
    getDashboardStats(): Promise<DashboardStats>;
    getMaterialBySku(sku: string): Promise<MaterialView | null>;
    getMaterials(): Promise<Array<MaterialView>>;
    getMovements(): Promise<Array<Movement>>;
    getMovementsByMaterial(sku: string): Promise<Array<Movement>>;
    getMovementsByZone(zoneId: string): Promise<Array<Movement>>;
    getReceiptById(id: string): Promise<ReceiptView | null>;
    getReceipts(): Promise<Array<ReceiptView>>;
    getSampleData(): Promise<void>;
    getZones(): Promise<Array<ZoneView>>;
    isCallerAdmin(): Promise<boolean>;
    recordMovement(id: string, materialSku: string, fromLocation: string, toLocation: string, qty: bigint, movementType: MovementType, reasonCode: string, user: string): Promise<void>;
    updateBin(id: string, code: string | null, capacity: bigint | null): Promise<boolean>;
    updateMaterial(sku: string, name: string | null, description: string | null, quantity: bigint | null, unitOfMeasure: string | null, status: MaterialStatus | null): Promise<boolean>;
    updateReceipt(id: string, poNumber: string | null, status: ReceiptStatus | null): Promise<boolean>;
    updateReceiptLineItem(receiptId: string, lineItemId: string, qtyReceived: bigint | null, condition: string | null, targetBinId: string | null): Promise<boolean>;
    updateZone(id: string, name: string | null, description: string | null, capacityLimit: bigint | null): Promise<boolean>;
}
