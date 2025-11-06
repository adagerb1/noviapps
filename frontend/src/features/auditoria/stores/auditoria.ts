import { defineStore } from 'pinia';

import type { AuditoriaEvento } from '@/services/api/types';
import { listAuditoria } from '@/features/auditoria/services/auditoriaService';

interface AuditoriaState {
  items: AuditoriaEvento[];
  loading: boolean;
  error: string | null;
}

export const useAuditoriaStore = defineStore('auditoria', {
  state: (): AuditoriaState => ({
    items: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        const response = await listAuditoria();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener la auditoría.');
        }

        this.items = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    }
  }
});
