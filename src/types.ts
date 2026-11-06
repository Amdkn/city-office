export interface AgentTelemetryEvent {
  id: string;
  sourceHolon: "FKB00" | "FKB01" | "FKB02" | "FKB03" | "FKB04" | "FKB06" | "FKB07";
  targetParcel: string;
  status: "IN_TRANSIT" | "CONSOLIDATED" | "IDLE";
  payloadSummary?: string;
  timestamp: string;
}

export interface CityOfficeConfig {
  centralSanctuaryRadius: number; // 24 unites CubeFarm
  ringRoadInnerRadius: number;     // 28 unites Agent-Office
  ringRoadOuterRadius: number;     // 38 unites Agent-Office
  peripheralInnerRadius: number;   // 44 unites Immeubles FKB
  peripheralOuterRadius: number;   // 80 unites Skyline
}
