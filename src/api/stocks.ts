import api from './axios';
import { 
  StockItem, 
  StockLogEntry, 
  StockSummary, 
  StockCreateInput, 
  StockUpdateInput 
} from '../types/stock';

const endpoint = '/stocks';

/**
 * ✅ Get all stock items (with populated fibre and category names)
 */
export const getAllStocks = async (): Promise<StockItem[]> => {
  const response = await api.get(endpoint);
  return response.data.data;
};

/**
 * ✅ Get stock summary statistics
 */
export const getStockSummary = async (): Promise<StockSummary> => {
  const response = await api.get(`${endpoint}/summary`);
  return response.data;
};

/**
 * ✅ Get a single stock item by ID
 */
export const getStockById = async (id: string): Promise<StockItem> => {
  const response = await api.get(`${endpoint}/${id}`);
  return response.data;
};

/**
 * ✅ Create a new stock item
 */
export const createStock = async (data: StockCreateInput): Promise<StockItem> => {
  const response = await api.post(endpoint, data);
  return response.data;
};

/**
 * ✅ Update an existing stock item
 */
export const updateStock = async (id: string, data: StockUpdateInput): Promise<StockItem> => {
  const response = await api.put(`${endpoint}/${id}`, data);
  return response.data;
};

/**
 * ✅ Delete a stock item
 */
export const deleteStock = async (id: string): Promise<any> => {
  const response = await api.delete(`${endpoint}/${id}`);
  return response.data;
};

/**
 * ✅ Get stock logs/history
 */
export const getStockLogs = async (id: string): Promise<StockLogEntry[]> => {
  const response = await api.get(`${endpoint}/${id}/logs`);
  return response.data;
};

/**
 * ✅ Adjust stock quantity (optional)
 */
export const adjustStock = async (
  id: string, 
  adjustment: number, 
  reason: string, 
  type: 'INCREASE' | 'DECREASE'
): Promise<StockItem> => {
  const response = await api.post(`${endpoint}/${id}/adjust`, {
    adjustment,
    reason,
    type
  });
  return response.data;
}; 