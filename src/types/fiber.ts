// Fiber category interface
export interface FiberCategory {
  id: string;
  name: string;
  description?: string;
}

// Fiber entity
export interface Fiber {
  is_dynamic: any;
  outwardStock: string;
  description: string;
  consumedStock: string;
  inwardStock: string;
  closingStock: string;
  id: string;
  fibreName: string;
  fibreCode: string;
  stockKg: number;
  categoryId?: string | null;
  category?: FiberCategory | null;
}

// For dashboard internal computation
export interface PendingFiberSummary {
  fibre_id: string;
  fibre_code: string;
  fibre_name: string;
  category_name?: string;
  available_kg: number;
  required_kg: number;
  shortage_kg: number;
}

// For final UI-ready output
export interface PendingFiberEntry {
  fibre_code: string;
  fibre_name: string;
  category: string;
  available: number;
  required: number;
  shortfall: number;
}