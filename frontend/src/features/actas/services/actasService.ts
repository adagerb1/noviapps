import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockActas } from '@/services/mockData';
import type { Acta, ApiResponse } from '@/services/api/types';

let cache = [...mockActas];

export async function listActas(): Promise<ApiResponse<Acta[]>> {
  if (shouldUseMockApi()) {
    return mockApiResponse(cache);
  }

  const { data } = await apiClient.get<ApiResponse<Acta[]>>('/get_actas.php');
  return data;
}

export async function createActa(payload: Acta): Promise<ApiResponse<Acta>> {
  if (shouldUseMockApi()) {
    const newActa = { ...payload, id: (cache.at(-1)?.id ?? 0) + 1 };
    cache = [newActa, ...cache];
    return mockApiResponse(newActa);
  }

  const { data } = await apiClient.post<ApiResponse<Acta>>('/set_acta.php', payload);
  return data;
}

export async function downloadActaPdf(id: number): Promise<Blob> {
  if (shouldUseMockApi()) {
    const blob = new Blob([`Acta ${id}`], { type: 'application/pdf' });
    return Promise.resolve(blob);
  }

  const response = await apiClient.get(`/get_acta_pdf.php`, {
    params: { id },
    responseType: 'blob'
  });
  return response.data as Blob;
}
