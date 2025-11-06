<script setup lang="ts">
import { computed, onMounted } from 'vue';

import BaseBadge from '@/components/ui/BaseBadge.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import { formatDate } from '@/utils/formatters';
import { usePortalStore } from '@/features/portal/stores/portal';

const portalStore = usePortalStore();

onMounted(() => {
  portalStore.fetchResumen();
});

const proximoHito = computed(() => portalStore.timeline[0] ?? null);
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <BaseBadge color="info">Bienvenida</BaseBadge>
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Tu boda a un clic</h1>
      <p class="text-sm text-slate-500">
        Aquí encontrarás el estado de tus interacciones, actas y pagos. Nuestro equipo mantiene todo actualizado para ti.
      </p>
    </header>

    <BaseAlert v-if="proximoHito" type="success" title="Próximo hito">
      {{ proximoHito.titulo }} · {{ formatDate(proximoHito.createdAt) }}
      <p class="mt-2 text-sm">{{ proximoHito.descripcion }}</p>
    </BaseAlert>

    <BaseAlert v-if="portalStore.error" type="error">{{ portalStore.error }}</BaseAlert>

    <div class="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">¿Deseas enviar una sugerencia?</h2>
      <p class="mt-1 text-sm text-slate-500">
        Tus comentarios son muy importantes. Haz clic en el botón para compartir nuevas ideas con el equipo.
      </p>
      <BaseButton class="mt-4" :to="{ name: 'portal.sugerencias' }">Registrar sugerencia</BaseButton>
    </div>
    <section class="space-y-3">
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Actividad reciente</h2>
      <ul class="space-y-3">
        <li v-for="event in portalStore.timeline" :key="event.id" class="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
          <p class="text-xs uppercase tracking-wide text-slate-400">{{ new Date(event.createdAt).toLocaleString() }}</p>
          <p class="text-sm font-semibold text-slate-900 dark:text-slate-50">{{ event.titulo }}</p>
          <p class="text-sm text-slate-500">{{ event.descripcion }}</p>
        </li>
        <li v-if="portalStore.timeline.length === 0" class="text-sm text-slate-500">Aún no hay actividad registrada.</li>
      </ul>
    </section>
  </section>
</template>
