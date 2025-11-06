<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseTable from '@/components/ui/BaseTable.vue';
import BaseBadge from '@/components/ui/BaseBadge.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { formatDate, formatTime } from '@/utils/formatters';
import ActaDetail from '@/features/actas/components/ActaDetail.vue';
import ActaForm from '@/features/actas/components/ActaForm.vue';
import { useActasStore } from '@/features/actas/stores/actas';
import type { Acta } from '@/services/api/types';

const store = useActasStore();
const showCreateModal = ref(false);
const showDetail = ref(false);

const columns = [
  { key: 'consecutivo', label: 'Consecutivo' },
  { key: 'fecha', label: 'Fecha' },
  { key: 'horario', label: 'Horario' },
  { key: 'acuerdos', label: 'Acuerdos', align: 'right' as const }
];

onMounted(() => {
  store.fetchAll();
});

const rows = computed(() => store.items);

const openDetail = (id: number) => {
  const acta = store.items.find((item) => item.id === id) ?? null;
  store.selectActa(acta);
  showDetail.value = Boolean(acta);
};

const handleCreate = async (payload: Partial<Parameters<typeof store.create>[0]>) => {
  try {
    const baseDate = (payload.fecha as string | undefined) ?? new Date().toISOString().slice(0, 10);
    const startTime = payload.horaInicio ?? '09:00';
    const endTime = payload.horaFin ?? '10:00';

    const newActa = {
      id: Date.now(),
      eventoId: 101,
      consecutivo: Number(payload.consecutivo ?? rows.value.length + 1),
      fecha: baseDate,
      horaInicio: `${baseDate}T${startTime}`,
      horaFin: `${baseDate}T${endTime}`,
      asistentes: (payload.asistentes as string[]) ?? [],
      temas: (payload.temas as string[]) ?? [],
      acuerdos: (payload.acuerdos as string[]) ?? [],
      tareas:
        (payload.tareas as Acta['tareas']) ??
        [];
      adjuntos: [],
      createdAt: new Date().toISOString()
    } as Acta;

    await store.create(newActa);
    showCreateModal.value = false;
  } catch (error) {
    console.error(error);
  }
};

const downloadPdf = async (id: number) => {
  const blob = await store.downloadPdf(id);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `acta-${id}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Actas</h1>
        <p class="text-sm text-slate-500">Historial de reuniones y compromisos documentados.</p>
      </div>
      <BaseButton @click="showCreateModal = true">Crear acta</BaseButton>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <BaseTable :columns="columns">
      <tr
        v-for="row in rows"
        :key="row.id"
        class="cursor-pointer odd:bg-white even:bg-slate-50/70 transition hover:bg-primary-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
        @click="openDetail(row.id)"
      >
        <td class="px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-100">ACT-{{ row.consecutivo }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ formatDate(row.fecha) }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
          {{ formatTime(row.horaInicio) }} - {{ formatTime(row.horaFin) }}
        </td>
        <td class="px-4 py-3 text-right text-sm text-slate-500 dark:text-slate-300">
          <BaseBadge color="info">{{ row.acuerdos.length }} acuerdos</BaseBadge>
        </td>
      </tr>
      <tr v-if="rows.length === 0">
        <td colspan="4" class="px-4 py-6 text-center text-sm text-slate-500">No hay actas registradas aún.</td>
      </tr>
    </BaseTable>

    <BaseModal v-model="showCreateModal" title="Nueva acta" size="lg">
      <ActaForm @submit="handleCreate" />
    </BaseModal>

    <BaseModal v-model="showDetail" title="Detalle de acta" size="xl">
      <ActaDetail :acta="store.selected" @download="downloadPdf" @close="showDetail = false" />
    </BaseModal>
  </section>
</template>
