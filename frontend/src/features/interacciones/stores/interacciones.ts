import { defineStore } from 'pinia';

import type { Interaction, InteractionStatus, TimelineComment } from '@/services/api/types';
import {
  addInteractionComment,
  createInteraction,
  listInteractions,
  updateInteractionStatus
} from '@/features/interacciones/services/interaccionesService';

interface Filters {
  estado?: InteractionStatus;
  tipo?: Interaction['tipo'];
  responsableId?: number;
}

interface InteraccionesState {
  items: Interaction[];
  loading: boolean;
  filters: Filters;
  error: string | null;
  selected?: Interaction | null;
}

export const useInteraccionesStore = defineStore('interacciones', {
  state: (): InteraccionesState => ({
    items: [],
    loading: false,
    filters: {},
    error: null,
    selected: null
  }),
  getters: {
    countByStatus: (state) =>
      state.items.reduce(
        (acc, item) => {
          acc[item.estado] = (acc[item.estado] ?? 0) + 1;
          return acc;
        },
        {} as Record<InteractionStatus, number>
      )
  },
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        const response = await listInteractions(this.filters);

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener las interacciones.');
        }

        this.items = response.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    setFilters(filters: Filters) {
      this.filters = filters;
      this.fetchAll();
    },
    select(interaction: Interaction | null) {
      this.selected = interaction;
    },
    async changeStatus(id: number, estado: InteractionStatus) {
      const response = await updateInteractionStatus(id, estado);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible actualizar el estado.');
      }

      const index = this.items.findIndex((item) => item.id === id);

      if (index !== -1) {
        this.items[index] = response.data;

        if (this.selected?.id === id) {
          this.selected = response.data;
        }
      }
    },
    async create(payload: { tipo: Interaction['tipo']; asunto: string; mensaje: string; responsableId?: number; vence?: string }) {
      const response = await createInteraction(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible crear la interacción.');
      }

      this.items = [response.data, ...this.items];
      return response.data;
    },
    async addComment(interactionId: number, comment: Omit<TimelineComment, 'id' | 'createdAt'>) {
      const response = await addInteractionComment(interactionId, comment);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible agregar el comentario.');
      }

      const target = this.items.find((item) => item.id === interactionId);

      if (target) {
        target.comentarios.push(response.data);
      }

      if (this.selected?.id === interactionId) {
        this.selected?.comentarios.push(response.data);
      }
    }
  }
});
