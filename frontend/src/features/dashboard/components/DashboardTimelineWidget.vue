<script setup lang="ts">
import type { TimelineEvent } from '@/services/api/types';

const props = defineProps<{
  events: TimelineEvent[];
}>();
</script>

<template>
  <section class="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
    <header>
      <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Actividad reciente</h2>
      <p class="text-sm text-slate-500">Últimos eventos del timeline consolidado.</p>
    </header>
    <ol class="relative space-y-5 border-l border-slate-200 pl-5 dark:border-slate-700">
      <li v-for="event in props.events" :key="event.id" class="space-y-1">
        <span class="absolute -left-2.5 mt-1 h-2.5 w-2.5 rounded-full bg-primary-500"></span>
        <p class="text-xs uppercase tracking-wide text-slate-400">{{ new Date(event.createdAt).toLocaleString() }}</p>
        <p class="text-sm font-semibold text-slate-900 dark:text-slate-50">{{ event.titulo }}</p>
        <p class="text-sm text-slate-500">{{ event.descripcion }}</p>
      </li>
      <li v-if="props.events.length === 0" class="text-sm text-slate-500">Sin actividad registrada en las últimas horas.</li>
    </ol>
  </section>
</template>
