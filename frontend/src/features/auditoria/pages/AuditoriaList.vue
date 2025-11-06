<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';

import BaseTable from '@/components/ui/BaseTable.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { useAuditoriaStore } from '@/features/auditoria/stores/auditoria';

const store = useAuditoriaStore();
const filtroUsuario = ref('');

const columns = [
  { key: 'fecha', label: 'Fecha' },
  { key: 'usuario', label: 'Usuario' },
  { key: 'recurso', label: 'Recurso' },
  { key: 'accion', label: 'Acción' },
  { key: 'payload', label: 'Detalle' }
];

onMounted(() => {
  store.fetchAll();
});

const filtrados = computed(() =>
  filtroUsuario.value
    ? store.items.filter((item) => item.user.name.toLowerCase().includes(filtroUsuario.value.toLowerCase()))
    : store.items
);

const descargarCSV = () => {
  const headers = 'fecha,usuario,recurso,accion\n';
  const rows = store.items
    .map((item) => `${item.createdAt},${item.user.name},${item.recurso},${item.accion}`)
    .join('\n');
  const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'auditoria.csv';
  link.click();
  URL.revokeObjectURL(url);
};
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Auditoría</h1>
        <p class="text-sm text-slate-500">Revisa los cambios realizados por el equipo en cada módulo.</p>
      </div>
      <div class="flex gap-2">
        <input
          v-model="filtroUsuario"
          type="search"
          placeholder="Filtrar por usuario"
          class="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:border-slate-700 dark:bg-slate-900"
        />
        <BaseButton variant="ghost" @click="descargarCSV">Descargar CSV</BaseButton>
      </div>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <BaseTable :columns="columns">
      <tr v-for="item in filtrados" :key="item.id" class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80">
        <td class="px-4 py-3 text-sm text-slate-500">{{ new Date(item.createdAt).toLocaleString() }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ item.user.name }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ item.recurso }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ item.accion }}</td>
        <td class="px-4 py-3 text-xs text-slate-500">
          <pre class="whitespace-pre-wrap rounded-lg bg-slate-100 p-2 text-xs dark:bg-slate-800">{{ JSON.stringify(item.payload, null, 2) }}</pre>
        </td>
      </tr>
      <tr v-if="filtrados.length === 0">
        <td colspan="5" class="px-4 py-6 text-center text-sm text-slate-500">Sin registros con los filtros actuales.</td>
      </tr>
    </BaseTable>
  </section>
</template>
