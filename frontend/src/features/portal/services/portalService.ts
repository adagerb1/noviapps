import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockPortalPagos, mockInteractions, mockTimeline } from '@/services/mockData';
import type { ApiResponse, PortalPagoEstado, TimelineEvent } from '@/services/api/types';

export async function getPortalResumen(): Promise<ApiResponse<{ pagos: PortalPagoEstado[]; timeline: TimelineEvent[] }>> {
  if (shouldUseMockApi()) {
    const events = mockTimeline.filter((event) => event.tipo !== 'respuesta').slice(0, 5);
    return mockApiResponse({ pagos: mockPortalPagos, timeline: events });
  }

  const { data } = await apiClient.get<ApiResponse<{ pagos: PortalPagoEstado[]; timeline: TimelineEvent[] }>>('/get_portal.php');
  return data;
}

export async function enviarSugerencia(payload: { mensaje: string }): Promise<ApiResponse<{ ok: boolean }>> {
  if (shouldUseMockApi()) {
    return mockApiResponse({ ok: true });
  }

  const { data } = await apiClient.post<ApiResponse<{ ok: boolean }>>('/set_novia_sugerencia.php', payload);
  return data;
}
