import { defineStore } from 'pinia';

import type { BalanceResumen, Interaction, TimelineEvent } from '@/services/api/types';
import { shouldUseMockApi, mockApiResponse } from '@/services/mockAdapter';
import {
  mockBalance,
  mockInteractions,
  mockTimeline,
  mockActas,
  mockRespuestas
} from '@/services/mockData';
import apiClient from '@/services/apiClient';
import type { ApiResponse } from '@/services/api/types';

interface DashboardState {
  loading: boolean;
  error: string | null;
  interactions: Interaction[];
  balance: BalanceResumen | null;
  timeline: TimelineEvent[];
}

export const useDashboardStore = defineStore('dashboard', {
  state: (): DashboardState => ({
    loading: false,
    error: null,
    interactions: [],
    balance: null,
    timeline: []
  }),
  getters: {
    openInteractions: (state) => state.interactions.filter((item) => item.estado !== 'cerrada'),
    kpis: (state) => ({
      interaccionesAbiertas: state.interactions.filter((i) => i.estado !== 'resuelta').length,
      tareasPendientes: mockActas.flatMap((acta) => acta.tareas).filter((tarea) => tarea.estado !== 'hecho').length,
      respuestasRecientes: mockRespuestas.length,
      avanceFinanciero:
        state.balance && state.balance.totalPresupuesto > 0
          ? Math.round((state.balance.pagado / state.balance.totalPresupuesto) * 100)
          : 0
    })
  },
  actions: {
    async fetchOverview() {
      this.loading = true;
      this.error = null;

      try {
        if (shouldUseMockApi()) {
          const [interacciones, balance, timeline] = await Promise.all([
            mockApiResponse(mockInteractions),
            mockApiResponse(mockBalance),
            mockApiResponse(mockTimeline)
          ]);

          this.interactions = interacciones.data;
          this.balance = balance.data;
          this.timeline = timeline.data;
          return;
        }

        const [interacciones, balance, timeline] = await Promise.all([
          apiClient.get<ApiResponse<Interaction[]>>('/get_interacciones.php'),
          apiClient.get<ApiResponse<BalanceResumen>>('/get_balance.php'),
          apiClient.get<ApiResponse<TimelineEvent[]>>('/get_timeline.php')
        ]);

        if (!interacciones.data.ok || !balance.data.ok || !timeline.data.ok) {
          throw new Error('Respuesta inválida desde la API');
        }

        this.interactions = interacciones.data.data;
        this.balance = balance.data.data;
        this.timeline = timeline.data.data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'No fue posible cargar el dashboard.';
      } finally {
        this.loading = false;
      }
    }
  }
});
