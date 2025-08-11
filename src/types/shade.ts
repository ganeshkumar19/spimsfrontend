// Used when creating or updating a shade (input type)
export interface BlendFibreInput {
  fibreId: string;
  percentage: number;
}

// Used when fetching shades from the backend (includes fibre metadata)
export interface FibreComposition extends BlendFibreInput {
  fibre?: {
    fibreCode?: string;
    fibreName?: string;
    stockKg?: string;
    description?: string;
  };
}

// Used when creating or updating raw cotton entry
export interface RawCottonCompositionInput {
  percentage: number;
  cottonId: string; // can be '' if not selected
  notes?: string;
  grade?: string;
  source?: string;
  lotNumber?: string;
}

// Used when fetching raw cotton entries from backend
export interface RawCottonComposition extends RawCottonCompositionInput {
  id?: string;
  createdAt?: string;
  cotton?: {
    id: string;
    lotNumber: string;
    stockKg: string | null;
    grade: string;
    source: string;
  };
}

// Base shade interface shared across system
export interface Shade {
  id: string;
  shadeCode: string;
  shadeName: string;
  percentage: string;
  tenantId: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  blendComposition?: FibreComposition[];
  rawCottonCompositions?: RawCottonComposition[];
  shadeFibres?: any[];
}

// ✅ Used in create and update API payloads
export interface ShadeCreateInput {
  shadeCode: string;
  shadeName: string;
  percentage: string;
  tenantId: string;
  blendFibres: BlendFibreInput[];
  rawCottonCompositions?: RawCottonCompositionInput[];
}

// ✅ Used in frontend display views (with metadata & optional helpers)
export interface ShadeWithBlendDescription extends Shade {
  rawCottonCompositions?: RawCottonComposition[]; // updated to array
  blendComposition: FibreComposition[];

  // Optional helpers for UI display (e.g. table)
  blendCode?: string; // e.g. "COT + VIS"
  blendDescription?: string; // e.g. "Cotton - 50%, Viscose - 50%"
}