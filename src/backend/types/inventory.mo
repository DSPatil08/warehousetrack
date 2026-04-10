import Common "common";

module {
  public type Timestamp = Common.Timestamp;

  // --- Material ---
  public type MaterialStatus = { #available; #reserved; #damaged };

  public type Material = {
    sku           : Text;
    var name        : Text;
    var description : Text;
    var quantity    : Nat;
    var unitOfMeasure : Text;
    var status      : MaterialStatus;
  };

  public type MaterialView = {
    sku           : Text;
    name          : Text;
    description   : Text;
    quantity      : Nat;
    unitOfMeasure : Text;
    status        : MaterialStatus;
  };

  // --- Zone ---
  public type Zone = {
    id            : Text;
    var name        : Text;
    var description : Text;
    var capacityLimit : Nat;
  };

  public type ZoneView = {
    id            : Text;
    name          : Text;
    description   : Text;
    capacityLimit : Nat;
  };

  // --- Bin ---
  public type Bin = {
    id           : Text;
    code         : Text;
    zoneId       : Text;
    var capacity    : Nat;
    var currentItems : Nat;
  };

  public type BinView = {
    id           : Text;
    code         : Text;
    zoneId       : Text;
    capacity     : Nat;
    currentItems : Nat;
  };

  // --- Inbound Receipt ---
  public type ReceiptStatus = { #pending; #inProgress; #completed };

  public type ReceiptLineItem = {
    id          : Text;
    sku         : Text;
    var description : Text;
    qtyExpected : Nat;
    var qtyReceived : Nat;
    var condition   : Text;
    var targetBinId : Text;
  };

  public type ReceiptLineItemView = {
    id          : Text;
    sku         : Text;
    description : Text;
    qtyExpected : Nat;
    qtyReceived : Nat;
    condition   : Text;
    targetBinId : Text;
  };

  public type ReceiptView = {
    id        : Text;
    poNumber  : Text;
    date      : Timestamp;
    status    : ReceiptStatus;
    lineItems : [ReceiptLineItemView];
  };

  // --- Stock Movement ---
  public type MovementType = {
    #receiving;
    #transfer;
    #pick;
    #adjustment;
    #damage;
  };

  public type Movement = {
    id           : Text;
    timestamp    : Timestamp;
    materialSku  : Text;
    fromLocation : Text;
    toLocation   : Text;
    qty          : Nat;
    movementType : MovementType;
    reasonCode   : Text;
    user         : Text;
  };

  // --- Dashboard ---
  public type DashboardStats = {
    totalMaterials : Nat;
    totalQuantity  : Nat;
    zonesCount     : Nat;
    binsCount      : Nat;
    recentActivity : [Movement];
  };
};
