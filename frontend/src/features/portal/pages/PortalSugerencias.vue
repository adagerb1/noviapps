<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { ref } from 'vue';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseInput from '@/components/ui/BaseInput.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { useUiStore } from '@/stores/ui';
import { usePortalStore } from '@/features/portal/stores/portal';

const uiStore = useUiStore();
const portalStore = usePortalStore();
const submitting = ref(false);
const schema = yup.object({
  titulo: yup.string().required(),
  detalle: yup.string().required()
});

const handleSubmit = async (values: { titulo: string; detalle: string }) => {
  submitting.value = true;
  try {
    await portalStore.sugerir(`${values.titulo}: ${values.detalle}`);
    uiStore.pushToast({
      title: 'Sugerencia enviada',
      message: 'Nuestro equipo la revisará a la mayor brevedad.',
      type: 'success'
    });
  } finally {
    submitting.value = false;
  }
};
</script>

<template>
  <section class="space-y-6">
    <header>
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Enviar sugerencia</h1>
      <p class="mt-1 text-sm text-slate-500">
        Comparte ideas o solicitudes para mejorar la experiencia de tu boda. Responderemos directamente en el portal.
      </p>
    </header>

    <Form :validation-schema="schema" class="space-y-5" @submit="handleSubmit">
      <div>
        <Field name="titulo" v-slot="{ field, meta }">
          <BaseInput v-bind="field" id="titulo" label="Título" :error="meta.touched ? meta.errors[0] : undefined" />
        </Field>
        <ErrorMessage name="titulo" class="mt-1 text-xs font-semibold text-rose-500" />
      </div>

      <div>
        <Field name="detalle" v-slot="{ field, meta }">
          <BaseInput
            v-bind="field"
            id="detalle"
            label="Detalle"
            multiline
            :rows="6"
            :error="meta.touched ? meta.errors[0] : undefined"
          />
        </Field>
        <ErrorMessage name="detalle" class="mt-1 text-xs font-semibold text-rose-500" />
      </div>

      <BaseAlert type="info">Recibirás una notificación cuando el equipo actualice la respuesta.</BaseAlert>

      <BaseButton type="submit" :loading="submitting">Enviar sugerencia</BaseButton>
    </Form>
  </section>
</template>
