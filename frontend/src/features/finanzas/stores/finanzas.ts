import { defineStore } from 'pinia';

import type { BalanceResumen, PresupuestoAbono, PresupuestoRubro } from '@/services/api/types';
import {
  descargarBalance,
  exportarPresupuesto,
  getPresupuesto,
  registrarAbono as registrarAbonoService,
  saveRubro
} from '@/features/finanzas/services/finanzasService';

interface FinanzasState {
  rubros: PresupuestoRubro[];
  balance: BalanceResumen | null;
  loading: boolean;
  error: string | null;
}

export const useFinanzasStore = defineStore('finanzas', {
  state: (): FinanzasState => ({
    rubros: [],
    balance: null,
    loading: false,
    error: null
  }),
  getters: {
    totalRubros: (state) => state.rubros.length,
    totalPagado: (state) => state.balance?.pagado ?? 0,
    saldoPendiente: (state) => state.balance?.saldo ?? 0
  },
  actions: {
    async fetchPresupuesto() {
      this.loading = true;
      this.error = null;

      try {
        const response = await getPresupuesto();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener el presupuesto.');
        }

        this.rubros = response.data.rubros;
        this.balance = response.data.balance;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado al cargar el presupuesto.';
      } finally {
        this.loading = false;
      }
    },
    async guardarRubro(payload: PresupuestoRubro) {
      const response = await saveRubro(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible guardar el rubro.');
      }

      const index = this.rubros.findIndex((item) => item.id === payload.id);

      if (index === -1) {
        this.rubros.push(response.data);
      } else {
        this.rubros[index] = response.data;
      }

      return response.data;
    },
    async registrarAbono(payload: PresupuestoAbono) {
      const response = await registrarAbonoService(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible registrar el abono.');
      }

      if (this.balance) {
        this.balance.pagado += payload.monto;
        this.balance.saldo -= payload.monto;
      }

      return response.data;
    },
    async exportar(formato: string) {
      const blob = await exportarPresupuesto(formato);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `presupuesto.${formato}`;
      link.click();
      URL.revokeObjectURL(url);
    },
    async descargarBalance() {
      const blob = await descargarBalance();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'balance-final.pdf';
      link.click();
      URL.revokeObjectURL(url);
    }
  }
});
