import { ShadeWithBlendDescription } from './shade';

export interface OrderFormData {
  tenantId: string;
  orderNumber: string;
  buyerName: string;
  quantityKg: number;
  deliveryDate: string;
  status: 'pending' | 'in_progress' | 'completed' | 'dispatched' | 'Activate'; 
  createdBy: string;
  count?: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  buyerId: string;
  shadeId: string;
  quantity: string;
  quantity_kg: number; // Keep this for backward compatibility
  unitPrice: string;
  totalAmount: string;
  deliveryDate: string;
  orderDate: string;
  status: string;
  notes: string | null;
  tenantId: string;
  createdAt: string;
  updatedAt: string;
  count?: number;
  
  // Related objects (populated by API)
  buyer?: {
    id: string;
    name: string;
    contact: string;
    email: string;
    address: string;
  };
  shade?: ShadeWithBlendDescription;
}

