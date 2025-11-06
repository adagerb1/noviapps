<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseAlert from '@/components/ui/BaseAlert.vue';
import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseSelect from '@/components/ui/BaseSelect.vue';
import TimelineEventItem from '@/features/timeline/components/TimelineEventItem.vue';
import { useTimelineStore } from '@/features/timeline/stores/timeline';
import { useActasStore } from '@/features/actas/stores/actas';

const timelineStore = useTimelineStore();
const actasStore = useActasStore();
const successMessage = ref<string | null>(null);

const schema = yup.object({
  actaId: yup.number().required('Selecciona un acta'),
  contenido: yup.string().required('El contenido es obligatorio'),
  visibilidad: yup.mixed<'publica' | 'interna'>().oneOf(['publica', 'interna']).required()
});

const filters = ref<{ tipo?: string }>({});

onMounted(() => {
  timelineStore.fetchAll();
  if (actasStore.items.length === 0) {
    actasStore.fetchAll();
  }
});

const filteredEvents = computed(() => {
  if (!filters.value.tipo) {
    return timelineStore.events;
  }
  return timelineStore.events.filter((event) => event.tipo === filters.value.tipo);
});

const handleSubmit = async (values: { actaId: number; contenido: string; visibilidad: 'publica' | 'interna' }) => {
  successMessage.value = null;
  try {
    await timelineStore.addRespuesta({
      actaId: Number(values.actaId),
      eventoId: 101,
      fecha: new Date().toISOString().slice(0, 10),
      hora: new Date().toISOString().slice(11, 16),
      contenido: values.contenido,
      creador: { id: 21, name: 'Tatiana' },
      visibilidad: values.visibilidad
    });
    successMessage.value = 'Respuesta registrada correctamente.';
  } catch (error) {
    successMessage.value = error instanceof Error ? error.message : 'No fue posible registrar la respuesta.';
  }
};
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Timeline consolidado</h1>
      <p class="text-sm text-slate-500">Visualiza la secuencia de interacciones, actas y respuestas en un solo lugar.</p>
    </header>

    <div class="grid gap-6 lg:grid-cols-[2fr,1fr]">
      <div class="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Actividad</h2>
          <BaseSelect
            v-model="filters.tipo"
            :options="[
              { value: '', label: 'Todos' },
              { value: 'interaccion', label: 'Interacciones' },
              { value: 'acta', label: 'Actas' },
              { value: 'respuesta', label: 'Respuestas' }
            ]"
            class="w-40"
          />
        </div>
        <ol class="space-y-4 border-l border-slate-200 pl-6 dark:border-slate-700">
          <TimelineEventItem v-for="event in filteredEvents" :key="event.id" :event="event" />
          <li v-if="filteredEvents.length === 0" class="text-sm text-slate-500">Sin eventos registrados.</li>
        </ol>
      </div>

      <aside class="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-50">Registrar respuesta</h2>
        <Form :validation-schema="schema" class="space-y-4" @submit="handleSubmit">
          <Field name="actaId" v-slot="{ field, meta }">
            <BaseSelect
              :model-value="field.value"
              @update:model-value="field.value = $event"
              :options="actasStore.items.map((acta) => ({ value: acta.id, label: `Acta #${acta.consecutivo}` }))"
              label="Acta"
              :error="meta.touched ? meta.errors[0] : undefined"
            />
          </Field>
          <ErrorMessage name="actaId" class="text-xs font-semibold text-rose-500" />

          <Field name="visibilidad" v-slot="{ field, meta }">
            <BaseSelect
              :model-value="field.value"
              @update:model-value="field.value = $event"
              :options="[
                { value: 'publica', label: 'Visible para cliente' },
                { value: 'interna', label: 'Solo equipo interno' }
              ]"
              label="Visibilidad"
              :error="meta.touched ? meta.errors[0] : undefined"
            />
          </Field>
          <ErrorMessage name="visibilidad" class="text-xs font-semibold text-rose-500" />

          <Field name="contenido" v-slot="{ field, meta }">
            <BaseInput v-bind="field" type="textarea" rows="4" label="Contenido" :error="meta.touched ? meta.errors[0] : undefined" />
          </Field>
          <ErrorMessage name="contenido" class="text-xs font-semibold text-rose-500" />

          <BaseButton type="submit" block>Guardar respuesta</BaseButton>
        </Form>

        <BaseAlert v-if="timelineStore.error" type="error">{{ timelineStore.error }}</BaseAlert>
        <BaseAlert v-if="successMessage" type="success">{{ successMessage }}</BaseAlert>
      </aside>
    </div>
  </section>
</template>
