import { defineStore } from 'pinia';

import type { Acta } from '@/services/api/types';
import { createActa, downloadActaPdf, listActas } from '@/features/actas/services/actasService';

interface ActasState {
  items: Acta[];
  loading: boolean;
  error: string | null;
  selected: Acta | null;
}

export const useActasStore = defineStore('actas', {
  state: (): ActasState => ({
    items: [],
    loading: false,
    error: null,
    selected: null
  }),
  getters: {
    totalTareas: (state) => state.items.flatMap((acta) => acta.tareas).length
  },
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        const response = await listActas();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener las actas.');
        }

        this.items = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    selectActa(acta: Acta | null) {
      this.selected = acta;
    },
    async create(payload: Acta) {
      const response = await createActa(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible crear el acta.');
      }

      this.items = [response.data, ...this.items];
      return response.data;
    },
    async downloadPdf(id: number) {
      return downloadActaPdf(id);
    }
  }
});
