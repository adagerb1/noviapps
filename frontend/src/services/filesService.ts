import apiClient from './apiClient';
import type { ApiResponse, FileDescriptor } from './api/types';

export const uploadAttachment = async (file: File, payload: Record<string, unknown> = {}) => {
  const formData = new FormData();
  formData.append('file', file);
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, String(value));
    }
  });

  const { data } = await apiClient.post<ApiResponse<FileDescriptor>>('/set_adjunto.php', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

  if (!data.ok) {
    throw new Error(data.error?.message ?? 'No fue posible subir el archivo.');
  }

  return data.data;
};

export const downloadAttachment = async (id: string, params: Record<string, unknown> = {}) => {
  const response = await apiClient.get('/get_adjuntos.php', {
    params: { id, ...params },
    responseType: 'blob'
  });

  return response.data as Blob;
};
