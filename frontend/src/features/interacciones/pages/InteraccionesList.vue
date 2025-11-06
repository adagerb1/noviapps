<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseTable from '@/components/ui/BaseTable.vue';
import BaseBadge from '@/components/ui/BaseBadge.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import { formatDate } from '@/utils/formatters';
import InteraccionesFilters from '@/features/interacciones/components/InteraccionesFilters.vue';
import InteraccionDetailDrawer from '@/features/interacciones/components/InteraccionDetailDrawer.vue';
import NuevaInteraccionForm from '@/features/interacciones/components/NuevaInteraccionForm.vue';
import { useInteraccionesStore } from '@/features/interacciones/stores/interacciones';

const store = useInteraccionesStore();

const columns = [
  { key: 'asunto', label: 'Asunto' },
  { key: 'tipo', label: 'Tipo' },
  { key: 'responsable', label: 'Responsable' },
  { key: 'estado', label: 'Estado' },
  { key: 'vence', label: 'Vence', align: 'right' as const }
];

const statusColor: Record<string, string> = {
  abierta: 'warning',
  en_progreso: 'info',
  resuelta: 'success',
  cerrada: 'success'
};

const showCreateModal = ref(false);
const showDetail = ref(false);

onMounted(() => {
  store.fetchAll();
});

const filters = computed({
  get: () => store.filters,
  set: (value) => store.setFilters(value)
});

const rows = computed(() => store.items);

const openDetail = (id: number) => {
  const interaction = store.items.find((item) => item.id === id) ?? null;
  store.select(interaction);
  showDetail.value = Boolean(interaction);
};

const handleCreate = async (payload: Parameters<typeof store.create>[0]) => {
  try {
    await store.create(payload);
    showCreateModal.value = false;
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Interacciones</h1>
        <p class="text-sm text-slate-500">Gestiona tickets y sugerencias del equipo y la novia.</p>
      </div>
      <BaseButton @click="showCreateModal = true">Registrar interacción</BaseButton>
    </header>

    <InteraccionesFilters v-model="filters" @reset="store.fetchAll" />

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <BaseTable :columns="columns">
      <tr
        v-for="row in rows"
        :key="row.id"
        class="cursor-pointer odd:bg-white even:bg-slate-50/70 transition hover:bg-primary-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
        @click="openDetail(row.id)"
      >
        <td class="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-100">{{ row.asunto }}</td>
        <td class="px-4 py-3 text-sm capitalize text-slate-500">{{ row.tipo }}</td>
        <td class="px-4 py-3 text-sm text-slate-500">{{ row.responsable?.name ?? 'Sin asignar' }}</td>
        <td class="px-4 py-3">
          <BaseBadge :color="statusColor[row.estado]">{{ row.estado.replace('_', ' ') }}</BaseBadge>
        </td>
        <td class="px-4 py-3 text-right text-sm text-slate-500">
          {{ row.vence ? formatDate(row.vence) : '—' }}
        </td>
      </tr>
      <tr v-if="rows.length === 0">
        <td colspan="5" class="px-4 py-6 text-center text-sm text-slate-500">No hay interacciones con los filtros actuales.</td>
      </tr>
    </BaseTable>

    <BaseModal v-model="showCreateModal" title="Registrar interacción">
      <NuevaInteraccionForm @submit="handleCreate" />
    </BaseModal>

    <InteraccionDetailDrawer
      :open="showDetail"
      :interaction="store.selected ?? null"
      @close="showDetail = false"
      @status-changed="store.fetchAll"
      @refreshed="store.fetchAll"
    />
  </section>
</template>
