<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import type { Proveedor } from '@/services/api/types';

const emits = defineEmits<{ submit: [value: Proveedor] }>();

const schema = yup.object({
  nombre: yup.string().required(),
  contacto: yup.string().required(),
  categoria: yup.string().optional(),
  telefono: yup.string().optional(),
  email: yup.string().email().optional(),
  notas: yup.string().optional()
});
</script>

<template>
  <Form :validation-schema="schema" class="space-y-4" @submit="emits('submit', $event)">
    <Field name="nombre" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Nombre" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="nombre" class="text-xs font-semibold text-rose-500" />

    <Field name="contacto" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Contacto" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="contacto" class="text-xs font-semibold text-rose-500" />

    <Field name="categoria" v-slot="{ field }">
      <BaseInput v-bind="field" label="Categoría" />
    </Field>

    <div class="grid gap-3 md:grid-cols-2">
      <Field name="telefono" v-slot="{ field }">
        <BaseInput v-bind="field" label="Teléfono" />
      </Field>
      <Field name="email" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="email" label="Email" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
    </div>

    <Field name="notas" v-slot="{ field }">
      <BaseInput v-bind="field" label="Notas" multiline :rows="4" />
    </Field>

    <BaseButton type="submit" block>Guardar proveedor</BaseButton>
  </Form>
</template>
