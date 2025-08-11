export interface StockItem {
  id: string;
  fibreId: string;
  categoryId: string;
  stockKg: number;
  thresholdKg: number;
  lastUpdated: string;
  createdAt: string;
  // Optional fields for display (can be populated by API)
  fibreName?: string;
  categoryName?: string;
  category?: any;
}

export interface StockLogEntry {
  id: string;
  stockId: string;
  action: string;
  details: string;
  previousValue?: number;
  newValue?: number;
  createdAt: string;
  updatedBy?: string;
}

export interface StockSummary {
  totalFibreTypes: number;
  totalStockKg: number;
  belowThresholdCount: number;
  categories: string[];
}

export interface StockCreateInput {
  fibreId: string;
  categoryId: string;
  stockKg: number;
  thresholdKg: number;
}

export interface StockUpdateInput {
  fibreId?: string;
  categoryId?: string;
  stockKg?: number;
  thresholdKg?: number;
}