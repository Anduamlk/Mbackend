export interface IStoreStatistics {
  totalStores: number;
  activeStores: number;
  totalCapacity: number;
  totalOccupancy: number;
  averageOccupancyRate: number;
  storesByType: Record<string, number>;
  storesBySecurityLevel: Record<string, number>;
}