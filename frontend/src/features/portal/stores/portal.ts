import { defineStore } from 'pinia';

import type { PortalPagoEstado, TimelineEvent } from '@/services/api/types';
import { enviarSugerencia, getPortalResumen } from '@/features/portal/services/portalService';

interface PortalState {
  pagos: PortalPagoEstado[];
  timeline: TimelineEvent[];
  loading: boolean;
  error: string | null;
}

export const usePortalStore = defineStore('portal', {
  state: (): PortalState => ({
    pagos: [],
    timeline: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchResumen() {
      this.loading = true;
      this.error = null;

      try {
        const response = await getPortalResumen();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible cargar el portal.');
        }

        this.pagos = response.data.pagos;
        this.timeline = response.data.timeline;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    async sugerir(mensaje: string) {
      const response = await enviarSugerencia({ mensaje });

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible enviar la sugerencia.');
      }

      return response.data.ok;
    }
  }
});
