import apiClient from '@/services/apiClient';
import { mockApiResponse, shouldUseMockApi } from '@/services/mockAdapter';
import { mockIntegraciones } from '@/services/mockData';
import type {
  ApiResponse,
  IntegrationSettings,
  NotificationTriggerPayload,
  NotificationTriggerResult
} from '@/services/api/types';

let settingsCache: IntegrationSettings = mockIntegraciones;

export async function getIntegrationSettings(): Promise<ApiResponse<IntegrationSettings>> {
  if (shouldUseMockApi()) {
    return mockApiResponse(settingsCache);
  }

  const { data } = await apiClient.get<ApiResponse<IntegrationSettings>>('/get_integraciones.php');
  return data;
}

export async function triggerEmailNotification(
  payload: NotificationTriggerPayload
): Promise<ApiResponse<NotificationTriggerResult>> {
  if (shouldUseMockApi()) {
    const recipients = payload.recipients?.length ? payload.recipients : settingsCache.email.defaultRecipients;

    const response: NotificationTriggerResult = {
      queued: true,
      previewSubject: payload.subject ?? 'Actualización del evento',
      previewMessage:
        payload.message ?? 'Se registró una actualización relacionada con el evento. Consulta la plataforma para más detalles.',
      recipients,
      providerReference: 'mock-email-queue',
      queuedAt: new Date().toISOString()
    };

    settingsCache = {
      ...settingsCache,
      email: {
        ...settingsCache.email,
        lastDispatchedAt: response.queuedAt
      }
    };

    return mockApiResponse(response);
  }

  const { data } = await apiClient.post<ApiResponse<NotificationTriggerResult>>(
    '/set_notification_email.php',
    payload
  );
  return data;
}

export function primeIntegrationCache(settings: IntegrationSettings) {
  settingsCache = settings;
}
