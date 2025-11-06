<script setup lang="ts">
import { ref } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { forgotPassword } from '@/features/auth/services/authService';

const loading = ref(false);
const responseMessage = ref<string | null>(null);
const schema = yup.object({
  email: yup.string().email('Correo inválido').required('El correo es obligatorio')
});

const handleSubmit = async (values: { email: string }) => {
  loading.value = true;
  responseMessage.value = null;

  try {
    const response = await forgotPassword(values.email);
    responseMessage.value = response.data.message;
  } catch (error) {
    responseMessage.value = error instanceof Error ? error.message : 'No fue posible procesar la solicitud.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="space-y-6">
    <header>
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Recuperar acceso</h1>
      <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Ingresa el correo registrado y te enviaremos instrucciones para restablecer tu contraseña.
      </p>
    </header>

    <Form :validation-schema="schema" @submit="handleSubmit" class="space-y-5">
      <Field name="email" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="email" label="Correo electrónico" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="email" class="text-xs font-semibold text-rose-500" />

      <BaseButton type="submit" block :loading="loading">Enviar instrucciones</BaseButton>
    </Form>

    <BaseAlert v-if="responseMessage" type="info">{{ responseMessage }}</BaseAlert>
  </div>
</template>
