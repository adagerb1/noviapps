import { defineStore } from 'pinia';

import type { ComisionResumen, Proveedor } from '@/services/api/types';
import { listProveedores, saveComision, saveProveedor } from '@/features/proveedores/services/proveedoresService';

interface ProveedoresState {
  items: Proveedor[];
  comisiones: ComisionResumen[];
  loading: boolean;
  error: string | null;
  filtroCategoria: string;
}

export const useProveedoresStore = defineStore('proveedores', {
  state: (): ProveedoresState => ({
    items: [],
    comisiones: [],
    loading: false,
    error: null,
    filtroCategoria: ''
  }),
  getters: {
    filtrados: (state) =>
      state.filtroCategoria
        ? state.items.filter((item) => item.categoria === state.filtroCategoria)
        : state.items,
    resumenComision: (state) => (proveedorId: number) =>
      state.comisiones.find((item) => item.proveedorId === proveedorId)
  },
  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;

      try {
        const response = await listProveedores();

        if (!response.ok) {
          throw new Error(response.error?.message ?? 'No fue posible obtener los proveedores.');
        }

        this.items = response.data.proveedores;
        this.comisiones = response.data.comisiones;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Error inesperado.';
      } finally {
        this.loading = false;
      }
    },
    async guardarProveedor(payload: Proveedor) {
      const response = await saveProveedor(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible guardar el proveedor.');
      }

      const index = this.items.findIndex((item) => item.id === payload.id);
      if (index === -1) {
        this.items.push(response.data);
      } else {
        this.items[index] = response.data;
      }
    },
    async actualizarComision(payload: { proveedorId: number; tipo: 'porcentaje' | 'valor'; valor: number }) {
      const response = await saveComision(payload);

      if (!response.ok) {
        throw new Error(response.error?.message ?? 'No fue posible actualizar la comisión.');
      }

      const index = this.comisiones.findIndex((item) => item.proveedorId === payload.proveedorId);
      if (index === -1) {
        this.comisiones.push(response.data);
      } else {
        this.comisiones[index] = response.data;
      }
    }
  }
});
