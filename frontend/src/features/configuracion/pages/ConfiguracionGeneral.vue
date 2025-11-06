<script setup lang="ts">
import { onMounted } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { useConfiguracionStore } from '@/features/configuracion/stores/configuracion';

const store = useConfiguracionStore();

const schema = yup.object({
  nombrePareja: yup.string().required(),
  fechaEvento: yup.string().required(),
  locacionCeremonia: yup.string().required(),
  locacionRecepcion: yup.string().required(),
  brandingColor: yup.string().required()
});

onMounted(() => {
  if (!store.data) {
    store.fetch();
  }
});

const handleSubmit = async (values: any) => {
  if (!store.data) return;
  await store.update({ ...store.data, ...values });
};
</script>

<template>
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Configuración general</h1>
      <p class="mt-1 text-sm text-slate-500">Actualiza la información principal del evento y la identidad visual.</p>
    </header>

    <BaseAlert v-if="store.error" type="error">{{ store.error }}</BaseAlert>

    <Form v-if="store.data" :initial-values="store.data" :validation-schema="schema" class="space-y-4" @submit="handleSubmit">
      <Field name="nombrePareja" v-slot="{ field, meta }">
        <BaseInput v-bind="field" label="Nombre de la pareja" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="nombrePareja" class="text-xs font-semibold text-rose-500" />

      <Field name="fechaEvento" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="date" label="Fecha del evento" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="fechaEvento" class="text-xs font-semibold text-rose-500" />

      <div class="grid gap-3 md:grid-cols-2">
        <Field name="locacionCeremonia" v-slot="{ field, meta }">
          <BaseInput v-bind="field" label="Locación ceremonia" :error="meta.touched ? meta.errors[0] : undefined" />
        </Field>
        <Field name="locacionRecepcion" v-slot="{ field, meta }">
          <BaseInput v-bind="field" label="Locación recepción" :error="meta.touched ? meta.errors[0] : undefined" />
        </Field>
      </div>

      <Field name="brandingColor" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="color" label="Color principal" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="brandingColor" class="text-xs font-semibold text-rose-500" />

      <Field name="notas" v-slot="{ field }">
        <BaseInput v-bind="field" label="Notas" multiline :rows="4" />
      </Field>

      <BaseButton type="submit">Guardar cambios</BaseButton>
    </Form>
  </section>
</template>
