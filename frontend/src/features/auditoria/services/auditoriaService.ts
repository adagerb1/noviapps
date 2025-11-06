import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockAuditoria } from '@/services/mockData';
import type { ApiResponse, AuditoriaEvento } from '@/services/api/types';

export async function listAuditoria(): Promise<ApiResponse<AuditoriaEvento[]>> {
  if (shouldUseMockApi()) {
    return mockApiResponse(mockAuditoria);
  }

  const { data } = await apiClient.get<ApiResponse<AuditoriaEvento[]>>('/get_auditoria.php');
  return data;
}
