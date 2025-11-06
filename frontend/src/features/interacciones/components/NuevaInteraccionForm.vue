<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseSelect from '@/components/ui/BaseSelect.vue';
import type { Interaction } from '@/services/api/types';

const emits = defineEmits<{
  submit: [value: { tipo: Interaction['tipo']; asunto: string; mensaje: string; responsableId?: number; vence?: string }];
}>();

const schema = yup.object({
  tipo: yup.mixed<Interaction['tipo']>().oneOf(['operativa', 'sugerencia', 'proveedor']).required('Selecciona el tipo'),
  asunto: yup.string().required('El asunto es obligatorio'),
  mensaje: yup.string().required('El detalle es obligatorio'),
  responsableId: yup.number().optional(),
  vence: yup.string().optional()
});

const tipoOptions: { id: Interaction['tipo']; label: string }[] = [
  { id: 'operativa', label: 'Operativa' },
  { id: 'sugerencia', label: 'Sugerencia' },
  { id: 'proveedor', label: 'Proveedor' }
];
</script>

<template>
  <Form :validation-schema="schema" class="space-y-4" @submit="emits('submit', $event)">
    <Field name="tipo" v-slot="{ field, meta }">
      <BaseSelect
        v-bind="field"
        :options="tipoOptions"
        label="Tipo"
        placeholder="Selecciona"
        :error="meta.touched ? meta.errors[0] : undefined"
      />
    </Field>
    <ErrorMessage name="tipo" class="text-xs font-semibold text-rose-500" />

    <Field name="asunto" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Asunto" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="asunto" class="text-xs font-semibold text-rose-500" />

    <Field name="mensaje" v-slot="{ field, meta }">
      <BaseInput v-bind="field" type="textarea" label="Mensaje" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="mensaje" class="text-xs font-semibold text-rose-500" />

    <div class="grid gap-3 md:grid-cols-2">
      <Field name="responsableId" v-slot="{ field }">
        <BaseInput v-bind="field" type="number" min="1" label="Responsable (ID)" />
      </Field>
      <Field name="vence" v-slot="{ field }">
        <BaseInput v-bind="field" type="date" label="Fecha vencimiento" />
      </Field>
    </div>

    <BaseButton type="submit" block>Crear interacción</BaseButton>
  </Form>
</template>
