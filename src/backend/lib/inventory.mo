import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Types "../types/inventory";

module {
  // ---- type aliases for internal state ----
  public type Materials  = Map.Map<Text, Types.Material>;
  public type Zones      = Map.Map<Text, Types.Zone>;
  public type Bins       = Map.Map<Text, Types.Bin>;
  public type Receipts   = Map.Map<Text, ReceiptInternal>;
  public type Movements  = List.List<Types.Movement>;

  public type ReceiptInternal = {
    id        : Text;
    poNumber  : Text;
    var date   : Types.Timestamp;
    var status : Types.ReceiptStatus;
    lineItems  : List.List<Types.ReceiptLineItem>;
  };

  // ---- Internal view helpers ----
  public func toMaterialView(m : Types.Material) : Types.MaterialView {
    {
      sku           = m.sku;
      name          = m.name;
      description   = m.description;
      quantity      = m.quantity;
      unitOfMeasure = m.unitOfMeasure;
      status        = m.status;
    };
  };

  public func toZoneView(z : Types.Zone) : Types.ZoneView {
    {
      id            = z.id;
      name          = z.name;
      description   = z.description;
      capacityLimit = z.capacityLimit;
    };
  };

  public func toBinView(b : Types.Bin) : Types.BinView {
    {
      id           = b.id;
      code         = b.code;
      zoneId       = b.zoneId;
      capacity     = b.capacity;
      currentItems = b.currentItems;
    };
  };

  public func toLineItemView(li : Types.ReceiptLineItem) : Types.ReceiptLineItemView {
    {
      id          = li.id;
      sku         = li.sku;
      description = li.description;
      qtyExpected = li.qtyExpected;
      qtyReceived = li.qtyReceived;
      condition   = li.condition;
      targetBinId = li.targetBinId;
    };
  };

  public func toReceiptView(r : ReceiptInternal) : Types.ReceiptView {
    {
      id        = r.id;
      poNumber  = r.poNumber;
      date      = r.date;
      status    = r.status;
      lineItems = r.lineItems.map<Types.ReceiptLineItem, Types.ReceiptLineItemView>(toLineItemView).toArray();
    };
  };

  // ---- Material ----
  public func createMaterial(
    materials     : Materials,
    sku           : Text,
    name          : Text,
    description   : Text,
    quantity      : Nat,
    unitOfMeasure : Text,
    status        : Types.MaterialStatus,
  ) : Bool {
    if (materials.containsKey(sku)) { return false };
    let m : Types.Material = {
      sku;
      var name        = name;
      var description = description;
      var quantity    = quantity;
      var unitOfMeasure = unitOfMeasure;
      var status      = status;
    };
    materials.add(sku, m);
    true;
  };

  public func updateMaterial(
    materials     : Materials,
    sku           : Text,
    name          : ?Text,
    description   : ?Text,
    quantity      : ?Nat,
    unitOfMeasure : ?Text,
    status        : ?Types.MaterialStatus,
  ) : Bool {
    switch (materials.get(sku)) {
      case null { false };
      case (?m) {
        switch (name)          { case (?v) { m.name          := v }; case null {} };
        switch (description)   { case (?v) { m.description   := v }; case null {} };
        switch (quantity)      { case (?v) { m.quantity       := v }; case null {} };
        switch (unitOfMeasure) { case (?v) { m.unitOfMeasure  := v }; case null {} };
        switch (status)        { case (?v) { m.status         := v }; case null {} };
        true;
      };
    };
  };

  public func getMaterials(materials : Materials) : [Types.MaterialView] {
    materials.values().map<Types.Material, Types.MaterialView>(toMaterialView).toArray();
  };

  public func getMaterialBySku(materials : Materials, sku : Text) : ?Types.MaterialView {
    switch (materials.get(sku)) {
      case null  { null };
      case (?m)  { ?toMaterialView(m) };
    };
  };

  // ---- Zone ----
  public func createZone(
    zones         : Zones,
    id            : Text,
    name          : Text,
    description   : Text,
    capacityLimit : Nat,
  ) : Bool {
    if (zones.containsKey(id)) { return false };
    let z : Types.Zone = {
      id;
      var name          = name;
      var description   = description;
      var capacityLimit = capacityLimit;
    };
    zones.add(id, z);
    true;
  };

  public func updateZone(
    zones         : Zones,
    id            : Text,
    name          : ?Text,
    description   : ?Text,
    capacityLimit : ?Nat,
  ) : Bool {
    switch (zones.get(id)) {
      case null { false };
      case (?z) {
        switch (name)          { case (?v) { z.name          := v }; case null {} };
        switch (description)   { case (?v) { z.description   := v }; case null {} };
        switch (capacityLimit) { case (?v) { z.capacityLimit := v }; case null {} };
        true;
      };
    };
  };

  public func getZones(zones : Zones) : [Types.ZoneView] {
    zones.values().map<Types.Zone, Types.ZoneView>(toZoneView).toArray();
  };

  // ---- Bin ----
  public func createBin(
    bins     : Bins,
    id       : Text,
    code     : Text,
    zoneId   : Text,
    capacity : Nat,
  ) : Bool {
    if (bins.containsKey(id)) { return false };
    let b : Types.Bin = {
      id;
      code;
      zoneId;
      var capacity     = capacity;
      var currentItems = 0;
    };
    bins.add(id, b);
    true;
  };

  public func updateBin(
    bins     : Bins,
    id       : Text,
    code     : ?Text,
    capacity : ?Nat,
  ) : Bool {
    switch (bins.get(id)) {
      case null { false };
      case (?b) {
        switch (capacity) { case (?v) { b.capacity := v }; case null {} };
        true;
      };
    };
  };

  public func getBins(bins : Bins) : [Types.BinView] {
    bins.values().map<Types.Bin, Types.BinView>(toBinView).toArray();
  };

  public func getBinsByZone(bins : Bins, zoneId : Text) : [Types.BinView] {
    bins.values()
      .filter(func(b : Types.Bin) : Bool { b.zoneId == zoneId })
      .map<Types.Bin, Types.BinView>(toBinView)
      .toArray();
  };

  // ---- Receipt ----
  public func createReceipt(
    receipts : Receipts,
    id       : Text,
    poNumber : Text,
  ) : Bool {
    if (receipts.containsKey(id)) { return false };
    let r : ReceiptInternal = {
      id;
      poNumber;
      var date   = Time.now();
      var status = #pending;
      lineItems  = List.empty<Types.ReceiptLineItem>();
    };
    receipts.add(id, r);
    true;
  };

  public func updateReceipt(
    receipts : Receipts,
    id       : Text,
    poNumber : ?Text,
    status   : ?Types.ReceiptStatus,
  ) : Bool {
    switch (receipts.get(id)) {
      case null { false };
      case (?r) {
        switch (poNumber) { case (?v) { /* immutable poNumber field — skip */ }; case null {} };
        switch (status)   { case (?v) { r.status := v }; case null {} };
        true;
      };
    };
  };

  public func completeReceipt(
    receipts  : Receipts,
    materials : Materials,
    movements : Movements,
    id        : Text,
    user      : Text,
  ) : Bool {
    switch (receipts.get(id)) {
      case null { false };
      case (?r) {
        if (r.status == #completed) { return false };
        r.status := #completed;
        // For each line item, update material quantity and record a receiving movement
        r.lineItems.forEach(func(li : Types.ReceiptLineItem) {
          let sku = li.sku;
          let qty = li.qtyReceived;
          // Update or create material quantity
          switch (materials.get(sku)) {
            case (?m) { m.quantity := m.quantity + qty };
            case null {};
          };
          // Record a movement for traceability
          let movId = id # "-" # li.id # "-recv";
          let mv : Types.Movement = {
            id           = movId;
            timestamp    = Time.now();
            materialSku  = sku;
            fromLocation = "INBOUND";
            toLocation   = li.targetBinId;
            qty          = qty;
            movementType = #receiving;
            reasonCode   = "PO:" # r.poNumber;
            user         = user;
          };
          movements.add(mv);
        });
        true;
      };
    };
  };

  public func getReceipts(receipts : Receipts) : [Types.ReceiptView] {
    receipts.values().map<ReceiptInternal, Types.ReceiptView>(toReceiptView).toArray();
  };

  public func getReceiptById(receipts : Receipts, id : Text) : ?Types.ReceiptView {
    switch (receipts.get(id)) {
      case null  { null };
      case (?r)  { ?toReceiptView(r) };
    };
  };

  // ---- Receipt Line Item ----
  public func addReceiptLineItem(
    receipts    : Receipts,
    receiptId   : Text,
    lineItemId  : Text,
    sku         : Text,
    description : Text,
    qtyExpected : Nat,
    condition   : Text,
    targetBinId : Text,
  ) : Bool {
    switch (receipts.get(receiptId)) {
      case null { false };
      case (?r) {
        if (r.status == #completed) { return false };
        let li : Types.ReceiptLineItem = {
          id          = lineItemId;
          sku;
          var description = description;
          qtyExpected;
          var qtyReceived = 0;
          var condition   = condition;
          var targetBinId = targetBinId;
        };
        r.lineItems.add(li);
        if (r.status == #pending) { r.status := #inProgress };
        true;
      };
    };
  };

  public func updateReceiptLineItem(
    receipts    : Receipts,
    receiptId   : Text,
    lineItemId  : Text,
    qtyReceived : ?Nat,
    condition   : ?Text,
    targetBinId : ?Text,
  ) : Bool {
    switch (receipts.get(receiptId)) {
      case null { false };
      case (?r) {
        switch (r.lineItems.find(func(li : Types.ReceiptLineItem) : Bool { li.id == lineItemId })) {
          case null { false };
          case (?li) {
            switch (qtyReceived) { case (?v) { li.qtyReceived := v }; case null {} };
            switch (condition)   { case (?v) { li.condition   := v }; case null {} };
            switch (targetBinId) { case (?v) { li.targetBinId := v }; case null {} };
            true;
          };
        };
      };
    };
  };

  // ---- Movement ----
  public func recordMovement(
    movements    : Movements,
    id           : Text,
    materialSku  : Text,
    fromLocation : Text,
    toLocation   : Text,
    qty          : Nat,
    movementType : Types.MovementType,
    reasonCode   : Text,
    user         : Text,
  ) {
    let mv : Types.Movement = {
      id;
      timestamp    = Time.now();
      materialSku;
      fromLocation;
      toLocation;
      qty;
      movementType;
      reasonCode;
      user;
    };
    movements.add(mv);
  };

  public func getMovements(movements : Movements) : [Types.Movement] {
    movements.toArray();
  };

  public func getMovementsByMaterial(movements : Movements, sku : Text) : [Types.Movement] {
    movements.filter(func(mv : Types.Movement) : Bool { mv.materialSku == sku }).toArray();
  };

  public func getMovementsByZone(
    movements : Movements,
    bins      : Bins,
    zoneId    : Text,
  ) : [Types.Movement] {
    // Collect bin IDs in this zone
    let zoneBinIds = bins.values()
      .filter(func(b : Types.Bin) : Bool { b.zoneId == zoneId })
      .map(func(b : Types.Bin) : Text { b.id })
      .toArray();

    movements.filter(func(mv : Types.Movement) : Bool {
      zoneBinIds.any(func(binId : Text) : Bool {
        mv.fromLocation == binId or mv.toLocation == binId
      });
    }).toArray();
  };

  // ---- Dashboard ----
  public func getDashboardStats(
    materials : Materials,
    zones     : Zones,
    bins      : Bins,
    movements : Movements,
  ) : Types.DashboardStats {
    let totalQuantity = materials.values()
      .foldLeft(0, func(acc : Nat, m : Types.Material) : Nat { acc + m.quantity });

    let allMovements = movements.toArray();
    let total = allMovements.size();
    let recentCount = if (total > 10) { 10 } else { total };
    let recent = allMovements.sliceToArray(
      total - recentCount,
      total,
    );

    {
      totalMaterials = materials.size();
      totalQuantity;
      zonesCount     = zones.size();
      binsCount      = bins.size();
      recentActivity = recent;
    };
  };

  // ---- Sample Data ----
  public func getSampleData(
    materials : Materials,
    zones     : Zones,
    bins      : Bins,
    receipts  : Receipts,
    movements : Movements,
  ) {
    // Only seed if state is empty
    if (not materials.isEmpty()) { return };

    // --- Zones ---
    ignore createZone(zones, "RCV", "Receiving",  "Inbound receiving dock area",       500);
    ignore createZone(zones, "STA", "Storage-A",  "Primary storage — bulk hardware",   2000);
    ignore createZone(zones, "STB", "Storage-B",  "Secondary storage — precision parts", 1500);

    // --- Bins (5+ per zone) ---
    ignore createBin(bins, "RCV-01", "RCV-01", "RCV", 100);
    ignore createBin(bins, "RCV-02", "RCV-02", "RCV", 100);
    ignore createBin(bins, "RCV-03", "RCV-03", "RCV", 100);
    ignore createBin(bins, "RCV-04", "RCV-04", "RCV", 100);
    ignore createBin(bins, "RCV-05", "RCV-05", "RCV", 100);

    ignore createBin(bins, "STA-01", "STA-01", "STA", 200);
    ignore createBin(bins, "STA-02", "STA-02", "STA", 200);
    ignore createBin(bins, "STA-03", "STA-03", "STA", 200);
    ignore createBin(bins, "STA-04", "STA-04", "STA", 200);
    ignore createBin(bins, "STA-05", "STA-05", "STA", 200);
    ignore createBin(bins, "STA-06", "STA-06", "STA", 200);

    ignore createBin(bins, "STB-01", "STB-01", "STB", 150);
    ignore createBin(bins, "STB-02", "STB-02", "STB", 150);
    ignore createBin(bins, "STB-03", "STB-03", "STB", 150);
    ignore createBin(bins, "STB-04", "STB-04", "STB", 150);
    ignore createBin(bins, "STB-05", "STB-05", "STB", 150);
    ignore createBin(bins, "STB-06", "STB-06", "STB", 150);

    // --- Materials (10+) ---
    ignore createMaterial(materials, "BLT-001",      "Bolt M6x20 Hex",           "Metric hex bolt M6 × 20 mm, zinc-plated",     500,  "PCS",  #available);
    ignore createMaterial(materials, "NUT-M8",       "Nut M8 Standard",          "Standard hex nut M8, grade 8",                300,  "PCS",  #available);
    ignore createMaterial(materials, "BEARING-6204", "Deep Groove Ball Bearing",  "6204-2RS deep groove ball bearing",           120,  "PCS",  #available);
    ignore createMaterial(materials, "SEAL-OR-15",   "O-Ring Seal 15mm",         "Nitrile O-ring, 15 mm ID × 2 mm cross",       800,  "PCS",  #available);
    ignore createMaterial(materials, "GSKT-HD-A",    "Head Gasket Type-A",       "Cylinder head gasket, aluminium composite",    40,  "PCS",  #available);
    ignore createMaterial(materials, "SPRING-C10",   "Compression Spring C10",   "Steel compression spring, 10 N/mm rate",      200,  "PCS",  #available);
    ignore createMaterial(materials, "SHIM-0.5",     "Shim Washer 0.5mm",        "Stainless steel shim washer, 0.5 mm thick",   600,  "PCS",  #available);
    ignore createMaterial(materials, "PIN-CYL-6",    "Cylindrical Pin 6mm",      "DIN 7 cylindrical pin, m6 tolerance, 6 mm",   250,  "PCS",  #available);
    ignore createMaterial(materials, "GEARSET-P3",   "Planetary Gear Set P3",    "3-planet spur gear set, mod 1.5",              15,  "SET",  #available);
    ignore createMaterial(materials, "CABLE-5M",     "Control Cable 5m",         "Stainless inner wire, PVC outer, 5 m reel",    75,  "MTR",  #available);
    ignore createMaterial(materials, "FILTER-HYD",   "Hydraulic Filter HF-20",   "Return-line hydraulic filter element, 20µm",   60,  "PCS",  #available);
    ignore createMaterial(materials, "PUMP-GEAR-01", "Gear Pump Assembly GP-01", "Cast iron external gear pump, 12 cc/rev",      8,   "PCS",  #reserved);
    ignore createMaterial(materials, "VALVE-CHK-10", "Check Valve 10mm",         "Brass check valve, 10 mm NPT, 10 bar rated",  45,  "PCS",  #available);
    ignore createMaterial(materials, "BRG-THR-51",   "Thrust Bearing 51105",     "Axial thrust bearing 51105, 25×42×11 mm",     35,  "PCS",  #available);

    // --- Sample Receipt ---
    ignore createReceipt(receipts, "RCP-001", "PO-2024-0042");
    ignore addReceiptLineItem(receipts, "RCP-001", "LI-001", "BLT-001", "Bolt M6x20 Hex", 500, "Good", "STA-01");
    ignore addReceiptLineItem(receipts, "RCP-001", "LI-002", "NUT-M8",  "Nut M8 Standard", 300, "Good", "STA-02");
    ignore updateReceiptLineItem(receipts, "RCP-001", "LI-001", ?500, null, null);
    ignore updateReceiptLineItem(receipts, "RCP-001", "LI-002", ?300, null, null);
    ignore completeReceipt(receipts, materials, movements, "RCP-001", "warehouse.admin");

    // --- Additional movements: transfers, picks, adjustments ---
    recordMovement(movements, "MV-002", "BEARING-6204", "RCV-02",  "STB-01", 120, #receiving,   "PO-2024-0038", "john.doe");
    recordMovement(movements, "MV-003", "SEAL-OR-15",   "RCV-01",  "STB-02", 800, #receiving,   "PO-2024-0039", "jane.smith");
    recordMovement(movements, "MV-004", "BLT-001",      "STA-01",  "STA-03",  50, #transfer,    "ZONE-REORG",   "john.doe");
    recordMovement(movements, "MV-005", "GEARSET-P3",   "STB-03",  "FLOOR",   3,  #pick,        "WO-1085",      "jane.smith");
    recordMovement(movements, "MV-006", "NUT-M8",       "STA-02",  "FLOOR",  20,  #pick,        "WO-1086",      "mike.ops");
    recordMovement(movements, "MV-007", "GSKT-HD-A",    "RCV-03",  "STB-04", 40,  #receiving,   "PO-2024-0040", "john.doe");
    recordMovement(movements, "MV-008", "PUMP-GEAR-01", "STB-05",  "FLOOR",  2,   #pick,        "WO-1090",      "jane.smith");
    recordMovement(movements, "MV-009", "FILTER-HYD",   "STA-05",  "FLOOR",  5,   #pick,        "WO-1092",      "mike.ops");
    recordMovement(movements, "MV-010", "SPRING-C10",   "STB-02",  "STA-04", 50,  #transfer,    "RESTOCK",      "john.doe");
    recordMovement(movements, "MV-011", "SHIM-0.5",     "STA-04",  "FLOOR",  100, #adjustment,  "CYCLE-COUNT",  "warehouse.admin");
    recordMovement(movements, "MV-012", "VALVE-CHK-10", "RCV-04",  "STB-06", 45,  #receiving,   "PO-2024-0041", "jane.smith");
    recordMovement(movements, "MV-013", "CABLE-5M",     "STB-06",  "FLOOR",  10,  #pick,        "WO-1095",      "mike.ops");
  };
};
