import { defineStore } from 'pinia';

import type { ConfiguracionGeneral } from '@/services/api/types';
import { getConfiguracion, saveConfiguracion } from '@/features/configuracion/services/configuracionService';

interface ConfiguracionState {
  data: ConfiguracionGeneral | null;
  loading: boolean;
  error: string | null;
}

export const useConfiguracionStore = defineStore('configuracion', {
  state: (): ConfiguracionState => ({
    data: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetch() {
      this.loading = true;
      this.error = null;

      try {
        const response = await getConfiguracion();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener la configuración.');
        }

        this.data = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    async update(payload: ConfiguracionGeneral) {
      const response = await saveConfiguracion(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible guardar la configuración.');
      }

      this.data = response.data;
    }
  }
});
