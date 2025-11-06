<script setup lang="ts">
import { onMounted } from 'vue';

import BaseAlert from '@/components/ui/BaseAlert.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseTable from '@/components/ui/BaseTable.vue';
import { formatCurrencyCOP } from '@/utils/formatters';
import DashboardKpiCard from '@/features/dashboard/components/DashboardKpiCard.vue';
import DashboardTimelineWidget from '@/features/dashboard/components/DashboardTimelineWidget.vue';
import { useDashboardStore } from '@/features/dashboard/stores/dashboard';

const store = useDashboardStore();

const columns = [
  { key: 'asunto', label: 'Interacción' },
  { key: 'responsable', label: 'Responsable' },
  { key: 'estado', label: 'Estado' },
  { key: 'vence', label: 'Vence', align: 'right' as const }
];

onMounted(() => {
  store.fetchOverview();
});
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Resumen del evento</h1>
        <p class="text-sm text-slate-500">Seguimiento integral de tareas, finanzas y actividad reciente.</p>
      </div>
      <BaseButton variant="secondary" @click="store.fetchOverview">Actualizar</BaseButton>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <DashboardKpiCard label="Interacciones abiertas" :value="store.kpis.interaccionesAbiertas" />
      <DashboardKpiCard label="Tareas pendientes" :value="store.kpis.tareasPendientes" tone="warning" />
      <DashboardKpiCard label="Respuestas recientes" :value="store.kpis.respuestasRecientes" tone="success" />
      <DashboardKpiCard
        label="Avance financiero"
        :value="`${store.kpis.avanceFinanciero}%`"
        :trend="store.balance ? `Pagado ${formatCurrencyCOP(store.balance.pagado)}` : undefined"
        tone="success"
      />
    </div>

    <div class="grid gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2 space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <header>
          <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Interacciones activas</h2>
          <p class="text-sm text-slate-500">Prioriza pendientes por responsable y fecha de vencimiento.</p>
        </header>
        <BaseTable :columns="columns">
          <tr
            v-for="interaction in store.openInteractions"
            :key="interaction.id"
            class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
          >
            <td class="px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-100">{{ interaction.asunto }}</td>
            <td class="px-4 py-3 text-sm text-slate-500">{{ interaction.responsable?.name ?? 'Sin asignar' }}</td>
            <td class="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-amber-500">
              {{ interaction.estado }}
            </td>
            <td class="px-4 py-3 text-right text-sm text-slate-500">
              {{ interaction.vence ? new Date(interaction.vence).toLocaleDateString() : '—' }}
            </td>
          </tr>
          <tr v-if="store.openInteractions.length === 0">
            <td colspan="4" class="px-4 py-6 text-center text-sm text-slate-500">Sin interacciones abiertas 🎉</td>
          </tr>
        </BaseTable>
      </div>
      <DashboardTimelineWidget class="lg:col-span-1" :events="store.timeline" />
    </div>
  </section>
</template>
