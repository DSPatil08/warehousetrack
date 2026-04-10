import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import InvLib  "lib/inventory";
import Types   "types/inventory";
import InvApi  "mixins/inventory-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let materials : InvLib.Materials = Map.empty<Text, Types.Material>();
  let zones     : InvLib.Zones     = Map.empty<Text, Types.Zone>();
  let bins      : InvLib.Bins      = Map.empty<Text, Types.Bin>();
  let receipts  : InvLib.Receipts  = Map.empty<Text, InvLib.ReceiptInternal>();
  let movements : InvLib.Movements = List.empty<Types.Movement>();

  include InvApi(accessControlState, materials, zones, bins, receipts, movements);
};
