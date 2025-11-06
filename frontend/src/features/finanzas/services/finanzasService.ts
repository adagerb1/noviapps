import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockRubros, mockBalance, mockAbonos } from '@/services/mockData';
import type {
  ApiResponse,
  BalanceResumen,
  PresupuestoAbono,
  PresupuestoRubro
} from '@/services/api/types';

let rubrosCache = [...mockRubros];
let abonosCache = [...mockAbonos];
let balanceCache = mockBalance;

export async function getPresupuesto(): Promise<ApiResponse<{ rubros: PresupuestoRubro[]; balance: BalanceResumen }>> {
  if (shouldUseMockApi()) {
    return mockApiResponse({ rubros: rubrosCache, balance: balanceCache });
  }

  const { data } = await apiClient.get<ApiResponse<{ rubros: PresupuestoRubro[]; balance: BalanceResumen }>>(
    '/get_presupuesto.php'
  );
  return data;
}

export async function saveRubro(payload: PresupuestoRubro): Promise<ApiResponse<PresupuestoRubro>> {
  if (shouldUseMockApi()) {
    const index = rubrosCache.findIndex((item) => item.id === payload.id);

    if (index === -1) {
      rubrosCache.push(payload);
    } else {
      rubrosCache[index] = payload;
    }

    return mockApiResponse(payload);
  }

  const { data } = await apiClient.post<ApiResponse<PresupuestoRubro>>('/set_presupuesto_rubro.php', payload);
  return data;
}

export async function registrarAbono(payload: PresupuestoAbono): Promise<ApiResponse<PresupuestoAbono>> {
  if (shouldUseMockApi()) {
    const abono = { ...payload, id: (abonosCache.at(-1)?.id ?? 0) + 1 };
    abonosCache = [abono, ...abonosCache];
    return mockApiResponse(abono);
  }

  const { data } = await apiClient.post<ApiResponse<PresupuestoAbono>>('/set_presupuesto_abono.php', payload);
  return data;
}

export async function exportarPresupuesto(formato: string = 'xlsx'): Promise<Blob> {
  if (shouldUseMockApi()) {
    return new Blob(['presupuesto'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  const response = await apiClient.get('/get_presupuesto.php', {
    params: { format: formato },
    responseType: 'blob'
  });
  return response.data as Blob;
}

export async function descargarBalance(): Promise<Blob> {
  if (shouldUseMockApi()) {
    return new Blob(['balance'], { type: 'application/pdf' });
  }

  const response = await apiClient.get('/get_balance.php', { responseType: 'blob' });
  return response.data as Blob;
}
