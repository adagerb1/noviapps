<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseSelect from '@/components/ui/BaseSelect.vue';

const props = defineProps<{ proveedorId: number }>();

const emits = defineEmits<{
  submit: [value: { proveedorId: number; tipo: 'porcentaje' | 'valor'; valor: number }];
}>();

const schema = yup.object({
  tipo: yup.mixed<'porcentaje' | 'valor'>().oneOf(['porcentaje', 'valor']).required(),
  valor: yup.number().min(0).required()
});
</script>

<template>
  <Form :validation-schema="schema" class="space-y-4" @submit="emits('submit', { proveedorId: props.proveedorId, ...$event })">
    <Field name="tipo" v-slot="{ field, meta }">
      <BaseSelect
        :model-value="field.value"
        @update:model-value="field.value = $event"
        :options="[
          { value: 'porcentaje', label: 'Porcentaje' },
          { value: 'valor', label: 'Valor fijo' }
        ]"
        label="Tipo de comisión"
        :error="meta.touched ? meta.errors[0] : undefined"
      />
    </Field>
    <ErrorMessage name="tipo" class="text-xs font-semibold text-rose-500" />

    <Field name="valor" v-slot="{ field, meta }">
      <BaseInput v-bind="field" type="number" min="0" label="Valor" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="valor" class="text-xs font-semibold text-rose-500" />

    <BaseButton type="submit" block>Guardar comisión</BaseButton>
  </Form>
</template>
