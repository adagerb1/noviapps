import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockProveedores, mockComisiones } from '@/services/mockData';
import type { ApiResponse, Proveedor, ComisionResumen } from '@/services/api/types';

let proveedoresCache = [...mockProveedores];
let comisionesCache = [...mockComisiones];

export async function listProveedores(): Promise<ApiResponse<{ proveedores: Proveedor[]; comisiones: ComisionResumen[] }>> {
  if (shouldUseMockApi()) {
    return mockApiResponse({ proveedores: proveedoresCache, comisiones: comisionesCache });
  }

  const { data } = await apiClient.get<ApiResponse<{ proveedores: Proveedor[]; comisiones: ComisionResumen[] }>>(
    '/get_proveedores.php'
  );
  return data;
}

export async function saveProveedor(payload: Proveedor): Promise<ApiResponse<Proveedor>> {
  if (shouldUseMockApi()) {
    const index = proveedoresCache.findIndex((item) => item.id === payload.id);
    if (index === -1) {
      proveedoresCache.push(payload);
    } else {
      proveedoresCache[index] = payload;
    }
    return mockApiResponse(payload);
  }

  const { data } = await apiClient.post<ApiResponse<Proveedor>>('/set_proveedor.php', payload);
  return data;
}

export async function saveComision(payload: { proveedorId: number; tipo: 'porcentaje' | 'valor'; valor: number }): Promise<ApiResponse<ComisionResumen>> {
  if (shouldUseMockApi()) {
    const resumen = comisionesCache.find((item) => item.proveedorId === payload.proveedorId);
    if (resumen) {
      resumen.totalComision = payload.tipo === 'valor' ? payload.valor : (resumen.totalPagos * payload.valor) / 100;
    }
    return mockApiResponse(
      resumen ?? { proveedorId: payload.proveedorId, totalPagos: 0, totalComision: payload.valor }
    );
  }

  const { data } = await apiClient.post<ApiResponse<ComisionResumen>>('/set_comision.php', payload);
  return data;
}
