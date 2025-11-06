<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseBadge from '@/components/ui/BaseBadge.vue';
import type { Acta } from '@/services/api/types';
const props = defineProps<{
  acta: Acta | null;
}>();

const emits = defineEmits<{ close: []; download: [id: number] }>();
</script>

<template>
  <div v-if="props.acta" class="space-y-6">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 class="text-xl font-semibold text-slate-900 dark:text-slate-50">Acta #{{ props.acta.consecutivo }}</h2>
        <p class="text-sm text-slate-500">
          {{ new Date(props.acta.fecha).toLocaleDateString() }} —
          {{ props.acta.horaInicio }} a {{ props.acta.horaFin }}
        </p>
      </div>
      <div class="flex gap-2">
        <BaseButton variant="secondary" @click="emits('download', props.acta!.id)">Descargar PDF</BaseButton>
        <BaseButton variant="ghost" @click="emits('close')">Cerrar</BaseButton>
      </div>
    </header>

    <section class="space-y-2">
      <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Asistentes</h3>
      <div class="flex flex-wrap gap-2">
        <BaseBadge v-for="persona in props.acta.asistentes" :key="persona" color="info">{{ persona }}</BaseBadge>
      </div>
    </section>

    <section class="space-y-2">
      <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Temas</h3>
      <ul class="list-disc space-y-1 pl-6 text-sm text-slate-600">
        <li v-for="tema in props.acta.temas" :key="tema">{{ tema }}</li>
      </ul>
    </section>

    <section class="space-y-2">
      <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Acuerdos</h3>
      <ul class="space-y-2">
        <li
          v-for="acuerdo in props.acta.acuerdos"
          :key="acuerdo"
          class="rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          {{ acuerdo }}
        </li>
      </ul>
    </section>

    <section class="space-y-2">
      <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Tareas</h3>
      <div class="space-y-3">
        <article
          v-for="tarea in props.acta.tareas"
          :key="tarea.desc"
          class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-sm font-semibold text-slate-800 dark:text-slate-100">{{ tarea.desc }}</p>
            <BaseBadge :color="tarea.estado === 'hecho' ? 'success' : tarea.estado === 'en_progreso' ? 'info' : 'warning'">
              {{ tarea.estado }}
            </BaseBadge>
          </div>
          <p class="text-sm text-slate-500">Responsable: {{ tarea.resp }} · Vence {{ tarea.vence }}</p>
        </article>
      </div>
    </section>

    <section v-if="props.acta.adjuntos.length" class="space-y-2">
      <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">Adjuntos</h3>
      <ul class="space-y-1 text-sm text-slate-600">
        <li v-for="file in props.acta.adjuntos" :key="file.id">{{ file.name }}</li>
      </ul>
    </section>
  </div>
  <p v-else class="text-sm text-slate-500">Selecciona un acta para ver su detalle.</p>
</template>
