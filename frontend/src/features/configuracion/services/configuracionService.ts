import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockConfiguracion } from '@/services/mockData';
import type { ApiResponse, ConfiguracionGeneral } from '@/services/api/types';

let configuracionCache = mockConfiguracion;

export async function getConfiguracion(): Promise<ApiResponse<ConfiguracionGeneral>> {
  if (shouldUseMockApi()) {
    return mockApiResponse(configuracionCache);
  }

  const { data } = await apiClient.get<ApiResponse<ConfiguracionGeneral>>('/get_configuracion.php');
  return data;
}

export async function saveConfiguracion(payload: ConfiguracionGeneral): Promise<ApiResponse<ConfiguracionGeneral>> {
  if (shouldUseMockApi()) {
    configuracionCache = payload;
    return mockApiResponse(configuracionCache);
  }

  const { data } = await apiClient.post<ApiResponse<ConfiguracionGeneral>>('/set_configuracion.php', payload);
  return data;
}
