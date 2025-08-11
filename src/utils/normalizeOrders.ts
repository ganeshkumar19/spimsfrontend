import { Order } from '../types/order';
import { FibreComposition } from '../types/shade';

export function normalizeOrders(orders: any): Order[] {
  console.log('normalizeOrders input:', orders);
  console.log('normalizeOrders type:', typeof orders);
  console.log('normalizeOrders isArray:', Array.isArray(orders));
  
  if (!orders) {
    console.error('normalizeOrders: orders is null or undefined');
    return [];
  }
  
  if (!Array.isArray(orders)) {
    console.error('normalizeOrders: orders is not an array', orders);
    return [];
  }
  
  return orders.map((order: any) => {
    const shade = order.shade || {};

    // Transform shade_fibres into blend_composition
    const blend_composition: FibreComposition[] = (shade.shade_fibres ?? []).map((sf: any) => ({
      fibre_id: sf.fibre_id,
      percentage: parseFloat(sf.percentage),
      fibre: sf.fibre,
    }));

    return {
      ...order,
      quantity_kg: parseFloat(order.quantity_kg),
      shade: {
        ...shade,
        blend_composition,
        raw_cotton_compositions: shade.raw_cotton_compositions ?? shade.raw_cotton_composition ?? [],
      },
    };
  });
}