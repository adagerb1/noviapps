<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';

const props = defineProps<{
  rubroId: number;
}>();

const emits = defineEmits<{
  submit: [value: { rubroId: number; monto: number; fecha: string; medio: string }];
}>();

const schema = yup.object({
  monto: yup.number().min(0).required(),
  fecha: yup.string().required(),
  medio: yup.string().required()
});
</script>

<template>
  <Form :validation-schema="schema" class="space-y-4" @submit="emits('submit', { ...$event, rubroId: props.rubroId })">
    <Field name="monto" v-slot="{ field, meta }">
      <BaseInput v-bind="field" type="number" min="0" label="Monto" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="monto" class="text-xs font-semibold text-rose-500" />

    <Field name="fecha" v-slot="{ field, meta }">
      <BaseInput v-bind="field" type="date" label="Fecha" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="fecha" class="text-xs font-semibold text-rose-500" />

    <Field name="medio" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Medio de pago" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="medio" class="text-xs font-semibold text-rose-500" />

    <BaseButton type="submit" block>Registrar abono</BaseButton>
  </Form>
</template>
