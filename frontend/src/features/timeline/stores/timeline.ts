import { defineStore } from 'pinia';

import type { TimelineEvent, Respuesta } from '@/services/api/types';
import { shouldUseMockApi, mockApiResponse } from '@/services/mockAdapter';
import { mockTimeline, mockRespuestas } from '@/services/mockData';
import apiClient from '@/services/apiClient';
import type { ApiResponse } from '@/services/api/types';

interface TimelineState {
  loading: boolean;
  events: TimelineEvent[];
  respuestas: Respuesta[];
  error: string | null;
}

export const useTimelineStore = defineStore('timeline', {
  state: (): TimelineState => ({
    loading: false,
    events: [],
    respuestas: [],
    error: null
  }),
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        if (shouldUseMockApi()) {
          const [events, respuestas] = await Promise.all([
            mockApiResponse(mockTimeline),
            mockApiResponse(mockRespuestas)
          ]);

          this.events = events.data;
          this.respuestas = respuestas.data;
          return;
        }

        const [events, respuestas] = await Promise.all([
          apiClient.get<ApiResponse<TimelineEvent[]>>('/get_timeline.php'),
          apiClient.get<ApiResponse<Respuesta[]>>('/get_respuestas.php')
        ]);

        if (!events.data.ok || !respuestas.data.ok) {
          throw new Error('No fue posible obtener el timeline.');
        }

        this.events = events.data.data;
        this.respuestas = respuestas.data.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado al cargar el timeline.';
      } finally {
        this.loading = false;
      }
    },
    async addRespuesta(payload: Omit<Respuesta, 'id' | 'createdAt'>) {
      if (shouldUseMockApi()) {
        const newRespuesta: Respuesta = {
          ...payload,
          id: Date.now(),
          createdAt: new Date().toISOString()
        };
        this.respuestas = [newRespuesta, ...this.respuestas];
        this.events = [
          {
            id: Date.now(),
            tipo: 'respuesta',
            titulo: `Respuesta acta #${payload.actaId}`,
            descripcion: payload.contenido,
            createdAt: new Date().toISOString()
          },
          ...this.events
        ];
        return newRespuesta;
      }

      const { data } = await apiClient.post<ApiResponse<Respuesta>>('/set_respuesta.php', payload);

      if (!data.ok) {
        throw new Error(data.error?.message ?? 'No fue posible registrar la respuesta.');
      }

      this.respuestas = [data.data, ...this.respuestas];
      return data.data;
    }
  }
});
