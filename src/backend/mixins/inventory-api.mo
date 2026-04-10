import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import InvLib "../lib/inventory";
import Types "../types/inventory";

mixin (
  accessControlState : AccessControl.AccessControlState,
  materials : InvLib.Materials,
  zones     : InvLib.Zones,
  bins      : InvLib.Bins,
  receipts  : InvLib.Receipts,
  movements : InvLib.Movements,
) {

  // ---- Material ----
  public shared ({ caller }) func createMaterial(
    sku           : Text,
    name          : Text,
    description   : Text,
    quantity      : Nat,
    unitOfMeasure : Text,
    status        : Types.MaterialStatus,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create materials");
    };
    InvLib.createMaterial(materials, sku, name, description, quantity, unitOfMeasure, status);
  };

  public shared ({ caller }) func updateMaterial(
    sku           : Text,
    name          : ?Text,
    description   : ?Text,
    quantity      : ?Nat,
    unitOfMeasure : ?Text,
    status        : ?Types.MaterialStatus,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update materials");
    };
    InvLib.updateMaterial(materials, sku, name, description, quantity, unitOfMeasure, status);
  };

  public query func getMaterials() : async [Types.MaterialView] {
    InvLib.getMaterials(materials);
  };

  public query func getMaterialBySku(sku : Text) : async ?Types.MaterialView {
    InvLib.getMaterialBySku(materials, sku);
  };

  // ---- Zone ----
  public shared ({ caller }) func createZone(
    id            : Text,
    name          : Text,
    description   : Text,
    capacityLimit : Nat,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create zones");
    };
    InvLib.createZone(zones, id, name, description, capacityLimit);
  };

  public shared ({ caller }) func updateZone(
    id            : Text,
    name          : ?Text,
    description   : ?Text,
    capacityLimit : ?Nat,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update zones");
    };
    InvLib.updateZone(zones, id, name, description, capacityLimit);
  };

  public query func getZones() : async [Types.ZoneView] {
    InvLib.getZones(zones);
  };

  // ---- Bin ----
  public shared ({ caller }) func createBin(
    id       : Text,
    code     : Text,
    zoneId   : Text,
    capacity : Nat,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create bins");
    };
    InvLib.createBin(bins, id, code, zoneId, capacity);
  };

  public shared ({ caller }) func updateBin(
    id       : Text,
    code     : ?Text,
    capacity : ?Nat,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update bins");
    };
    InvLib.updateBin(bins, id, code, capacity);
  };

  public query func getBins() : async [Types.BinView] {
    InvLib.getBins(bins);
  };

  public query func getBinsByZone(zoneId : Text) : async [Types.BinView] {
    InvLib.getBinsByZone(bins, zoneId);
  };

  // ---- Receipt ----
  public shared ({ caller }) func createReceipt(id : Text, poNumber : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create receipts");
    };
    InvLib.createReceipt(receipts, id, poNumber);
  };

  public shared ({ caller }) func updateReceipt(
    id       : Text,
    poNumber : ?Text,
    status   : ?Types.ReceiptStatus,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update receipts");
    };
    InvLib.updateReceipt(receipts, id, poNumber, status);
  };

  public shared ({ caller }) func completeReceipt(id : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can complete receipts");
    };
    let callerText = caller.toText();
    InvLib.completeReceipt(receipts, materials, movements, id, callerText);
  };

  public query func getReceipts() : async [Types.ReceiptView] {
    InvLib.getReceipts(receipts);
  };

  public query func getReceiptById(id : Text) : async ?Types.ReceiptView {
    InvLib.getReceiptById(receipts, id);
  };

  // ---- Receipt Line Item ----
  public shared ({ caller }) func addReceiptLineItem(
    receiptId   : Text,
    lineItemId  : Text,
    sku         : Text,
    description : Text,
    qtyExpected : Nat,
    condition   : Text,
    targetBinId : Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to add line items");
    };
    InvLib.addReceiptLineItem(receipts, receiptId, lineItemId, sku, description, qtyExpected, condition, targetBinId);
  };

  public shared ({ caller }) func updateReceiptLineItem(
    receiptId   : Text,
    lineItemId  : Text,
    qtyReceived : ?Nat,
    condition   : ?Text,
    targetBinId : ?Text,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update line items");
    };
    InvLib.updateReceiptLineItem(receipts, receiptId, lineItemId, qtyReceived, condition, targetBinId);
  };

  // ---- Movement ----
  public shared ({ caller }) func recordMovement(
    id           : Text,
    materialSku  : Text,
    fromLocation : Text,
    toLocation   : Text,
    qty          : Nat,
    movementType : Types.MovementType,
    reasonCode   : Text,
    user         : Text,
  ) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to record movements");
    };
    InvLib.recordMovement(movements, id, materialSku, fromLocation, toLocation, qty, movementType, reasonCode, user);
  };

  public query func getMovements() : async [Types.Movement] {
    InvLib.getMovements(movements);
  };

  public query func getMovementsByMaterial(sku : Text) : async [Types.Movement] {
    InvLib.getMovementsByMaterial(movements, sku);
  };

  public query func getMovementsByZone(zoneId : Text) : async [Types.Movement] {
    InvLib.getMovementsByZone(movements, bins, zoneId);
  };

  // ---- Dashboard ----
  public query func getDashboardStats() : async Types.DashboardStats {
    InvLib.getDashboardStats(materials, zones, bins, movements);
  };

  // ---- Sample Data ----
  public shared ({ caller }) func getSampleData() : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can load sample data");
    };
    InvLib.getSampleData(materials, zones, bins, receipts, movements);
  };
};
