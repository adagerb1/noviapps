<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseTable from '@/components/ui/BaseTable.vue';
import BaseBadge from '@/components/ui/BaseBadge.vue';
import BaseTabs from '@/components/ui/BaseTabs.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { formatCurrencyCOP } from '@/utils/formatters';
import RubroForm from '@/features/finanzas/components/RubroForm.vue';
import AbonoForm from '@/features/finanzas/components/AbonoForm.vue';
import { useFinanzasStore } from '@/features/finanzas/stores/finanzas';

const store = useFinanzasStore();

const columns = [
  { key: 'proveedorNombre', label: 'Proveedor' },
  { key: 'concepto', label: 'Concepto' },
  { key: 'estado', label: 'Estado' },
  { key: 'total', label: 'Total', align: 'right' as const },
  { key: 'acciones', label: '', align: 'right' as const }
];

const tabs = [
  { id: 'todos', label: 'Todos' },
  { id: 'pendiente', label: 'Pendientes' },
  { id: 'abonado', label: 'Abonados' },
  { id: 'pagado', label: 'Pagados' }
];

const activeTab = ref('todos');
const showRubroModal = ref(false);
const showAbonoModal = ref<{ open: boolean; rubroId: number | null }>({ open: false, rubroId: null });

onMounted(() => {
  store.fetchPresupuesto();
});

const filteredRows = computed(() => {
  if (activeTab.value === 'todos') {
    return store.rubros;
  }
  return store.rubros.filter((row) => row.estado === activeTab.value);
});

const statusColor: Record<string, string> = {
  pendiente: 'warning',
  abonado: 'info',
  pagado: 'success'
};

const openAbonoModal = (id: number) => {
  showAbonoModal.value = { open: true, rubroId: id };
};

const handleSaveRubro = async (payload: any) => {
  await store.guardarRubro({
    id: payload.id ?? Date.now(),
    eventoId: 101,
    proveedorId: 0,
    proveedorNombre: payload.proveedorNombre,
    concepto: payload.concepto,
    cantidad: Number(payload.cantidad),
    valorUnitario: Number(payload.valorUnitario),
    total: Number(payload.cantidad) * Number(payload.valorUnitario),
    estado: payload.estado
  });
  showRubroModal.value = false;
};

const handleAbono = async (payload: { rubroId: number; monto: number; fecha: string; medio: string }) => {
  await store.registrarAbono({
    id: Date.now(),
    rubroId: payload.rubroId,
    monto: Number(payload.monto),
    fecha: payload.fecha,
    medio: payload.medio,
    estado: 'confirmado'
  });
  showAbonoModal.value = { open: false, rubroId: null };
};

const exportar = (formato: 'xlsx' | 'csv') => store.exportar(formato);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Presupuesto</h1>
        <p class="text-sm text-slate-500">Controla los rubros, pagos y saldos pendientes.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <BaseButton variant="ghost" @click="exportar('xlsx')">Exportar Excel</BaseButton>
        <BaseButton variant="ghost" @click="store.descargarBalance()">Balance PDF</BaseButton>
        <BaseButton variant="secondary" @click="showAbonoModal = { open: true, rubroId: store.rubros[0]?.id ?? null }">Registrar abono</BaseButton>
        <BaseButton @click="showRubroModal = true">Nuevo rubro</BaseButton>
      </div>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <BaseTabs v-model="activeTab" :tabs="tabs">
      <div class="grid gap-4 text-sm text-slate-600 dark:text-slate-300 md:grid-cols-3">
        <div class="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <p class="text-xs uppercase tracking-wide text-slate-400">Presupuesto total</p>
          <p class="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-50">
            {{ formatCurrencyCOP(store.balance?.totalPresupuesto ?? 0) }}
          </p>
        </div>
        <div class="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <p class="text-xs uppercase tracking-wide text-slate-400">Pagado</p>
          <p class="mt-1 text-xl font-semibold text-emerald-600">
            {{ formatCurrencyCOP(store.totalPagado) }}
          </p>
        </div>
        <div class="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <p class="text-xs uppercase tracking-wide text-slate-400">Saldo</p>
          <p class="mt-1 text-xl font-semibold text-amber-600">
            {{ formatCurrencyCOP(store.saldoPendiente) }}
          </p>
        </div>
      </div>
    </BaseTabs>

    <BaseTable :columns="columns">
      <tr
        v-for="row in filteredRows"
        :key="row.id"
        class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
      >
        <td class="px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-100">{{ row.proveedorNombre }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ row.concepto }}</td>
        <td class="px-4 py-3">
          <BaseBadge :color="statusColor[row.estado]">{{ row.estado }}</BaseBadge>
        </td>
        <td class="px-4 py-3 text-right text-sm font-semibold text-slate-700 dark:text-slate-100">
          {{ formatCurrencyCOP(row.total) }}
        </td>
        <td class="px-4 py-3 text-right text-xs">
          <BaseButton size="xs" variant="ghost" @click="openAbonoModal(row.id)">Abono</BaseButton>
        </td>
      </tr>
      <tr v-if="filteredRows.length === 0">
        <td colspan="5" class="px-4 py-6 text-center text-sm text-slate-500">Sin rubros en este estado.</td>
      </tr>
    </BaseTable>

    <BaseModal v-model="showRubroModal" title="Registrar rubro" size="lg">
      <RubroForm @submit="handleSaveRubro" />
    </BaseModal>

    <BaseModal v-model="showAbonoModal.open" title="Registrar abono" size="md">
      <AbonoForm v-if="showAbonoModal.rubroId" :rubro-id="showAbonoModal.rubroId" @submit="handleAbono" />
    </BaseModal>
  </section>
</template>
