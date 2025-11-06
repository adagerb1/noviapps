import { defineStore } from 'pinia';

import type {
  IntegrationSettings,
  NotificationTriggerPayload,
  NotificationTriggerResult
} from '@/services/api/types';
import {
  getIntegrationSettings,
  primeIntegrationCache,
  triggerEmailNotification
} from '@/features/integraciones/services/integracionesService';

interface IntegracionesState {
  settings: IntegrationSettings | null;
  loading: boolean;
  error: string | null;
  sendingEmail: boolean;
  lastEmailResult: NotificationTriggerResult | null;
}

function normalizePhoneNumber(phone?: string) {
  if (!phone) return undefined;
  return phone.replace(/[^0-9+]/g, '');
}

export const useIntegracionesStore = defineStore('integraciones', {
  state: (): IntegracionesState => ({
    settings: null,
    loading: false,
    error: null,
    sendingEmail: false,
    lastEmailResult: null
  }),
  getters: {
    emailEnabled: (state) => state.settings?.email.enabled ?? false,
    whatsappEnabled: (state) => state.settings?.whatsapp.enabled ?? false,
    paymentsEnabled: (state) => state.settings?.payments.enabled ?? false,
    defaultEmailRecipients: (state) => state.settings?.email.defaultRecipients ?? [],
    whatsappPhone: (state) => normalizePhoneNumber(state.settings?.whatsapp.defaultPhoneNumber)
  },
  actions: {
    async fetchSettings(force = false) {
      if (this.loading) return;
      if (this.settings && !force) return;

      this.loading = true;
      this.error = null;

      try {
        const response = await getIntegrationSettings();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener las integraciones.');
        }

        this.settings = response.data;
        primeIntegrationCache(response.data);
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado al cargar integraciones.';
      } finally {
        this.loading = false;
      }
    },
    async ensureSettings() {
      if (!this.settings && !this.loading) {
        await this.fetchSettings();
      }
    },
    async sendEmailNotification(payload: NotificationTriggerPayload) {
      await this.ensureSettings();

      this.sendingEmail = true;
      this.error = null;

      try {
        const response = await triggerEmailNotification({
          ...payload,
          recipients: payload.recipients?.length ? payload.recipients : this.defaultEmailRecipients
        });

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible enviar la notificación por correo.');
        }

        this.lastEmailResult = response.data;

        if (this.settings) {
          this.settings = {
            ...this.settings,
            email: {
              ...this.settings.email,
              lastDispatchedAt: response.data.queuedAt
            }
          };
        }

        return response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado al enviar la notificación.';
        throw error;
      } finally {
        this.sendingEmail = false;
      }
    },
    buildWhatsappUrl(message: string) {
      if (!this.whatsappEnabled) return null;

      const phone = this.whatsappPhone;
      if (!phone) return null;

      const url = new URL('https://wa.me/' + phone.replace(/^\+/, ''));
      url.searchParams.set('text', message);
      return url.toString();
    }
  }
});
