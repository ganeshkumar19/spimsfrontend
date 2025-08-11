import {
  ShadeCreateInput,
  ShadeWithBlendDescription,
  FibreComposition,
  Shade,
} from '../types/shade';
import api from './axios';

const endpoint = '/api/shades';

/**
 * 🔁 Helper: Transform raw shade from API to typed ShadeWithBlendDescription
 */
function transformShade(shade: any): ShadeWithBlendDescription {
  const blendComposition: FibreComposition[] =
    shade.blendComposition?.map((sf: any) => ({
      fibreId: sf.fibreId,
      percentage: sf.percentage,
      fibre: sf.fibre,
    })) ?? [];

  const transformed = {
    ...shade,
    blendComposition,
    rawCottonCompositions: shade.rawCottonCompositions || [],
    blendCode: blendComposition.map((b) => b.fibre?.fibreCode).join(' + ') || '',
    blendDescription: blendComposition
      .map(
        (b) => `${b.fibre?.fibreName || b.fibre?.fibreCode} - ${b.percentage}%`
      )
      .join(', ') || '',
  };

  return transformed;
}

/**
 * ✅ Get all shades with fibre composition
 */
export const getAllShades = async (): Promise<Shade[]> => {
  const response = await api.get(endpoint);
  return response.data;
};

/**
 * ✅ Get a single shade by ID with composition metadata
 */
export const getShadeById = async (
  id: string
): Promise<ShadeWithBlendDescription> => {
  const response = await api.get(`${endpoint}/${id}`);
  return transformShade(response.data);
};

/**
 * ✅ Create a new shade (maps blend_composition to fibre_composition)
 */
export const createShade = async (data: ShadeCreateInput): Promise<any> => {
  const response = await api.post('/api/shades', data);
  return response.data;
};

/**
 * ✅ Update an existing shade (uses new camelCase structure)
 */
export const updateShade = (id: string, data: Partial<ShadeCreateInput>) => {
  return api.put(`${endpoint}/${id}`, data);
};

/**
 * ✅ Delete a shade by ID
 */
export const deleteShade = (id: string) => {
  return api.delete(`${endpoint}/${id}`);
};