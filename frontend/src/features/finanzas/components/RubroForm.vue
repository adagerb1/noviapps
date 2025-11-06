<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import type { PresupuestoRubro } from '@/services/api/types';

const props = defineProps<{
  initialValue?: PresupuestoRubro;
}>();

const emits = defineEmits<{
  submit: [value: PresupuestoRubro];
}>();

const schema = yup.object({
  proveedorNombre: yup.string().required(),
  concepto: yup.string().required(),
  cantidad: yup.number().min(1).required(),
  valorUnitario: yup.number().min(0).required(),
  estado: yup.mixed<'pendiente' | 'abonado' | 'pagado'>().oneOf(['pendiente', 'abonado', 'pagado']).required()
});
</script>

<template>
  <Form
    :validation-schema="schema"
    :initial-values="props.initialValue ?? { estado: 'pendiente', cantidad: 1, valorUnitario: 0 }"
    class="space-y-4"
    @submit="emits('submit', $event)"
  >
    <Field name="proveedorNombre" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Proveedor" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="proveedorNombre" class="text-xs font-semibold text-rose-500" />

    <Field name="concepto" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Concepto" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="concepto" class="text-xs font-semibold text-rose-500" />

    <div class="grid gap-3 md:grid-cols-2">
      <Field name="cantidad" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="number" min="1" label="Cantidad" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <Field name="valorUnitario" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="number" min="0" label="Valor unitario" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
    </div>

    <Field name="estado" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Estado (pendiente/abonado/pagado)" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="estado" class="text-xs font-semibold text-rose-500" />

    <BaseButton type="submit" block>Guardar rubro</BaseButton>
  </Form>
</template>
