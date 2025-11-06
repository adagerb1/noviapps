<script setup lang="ts">
import { computed, ref } from 'vue';
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { useAuthStore } from '@/stores/auth';
import { updateProfile } from '@/features/auth/services/authService';

const authStore = useAuthStore();
const successMessage = ref<string | null>(null);
const formError = ref<string | null>(null);
const loading = ref(false);

const schema = yup.object({
  name: yup.string().required('El nombre es obligatorio'),
  avatarUrl: yup.string().url('Debe ser una URL válida').optional(),
  password: yup.string().optional(),
  confirmPassword: yup
    .string()
    .optional()
    .oneOf([yup.ref('password'), ''], 'Las contraseñas no coinciden')
});

const initialValues = computed(() => ({
  name: authStore.user?.name ?? '',
  avatarUrl: authStore.user?.avatarUrl ?? '',
  password: '',
  confirmPassword: ''
}));

const handleSubmit = async (values: {
  name: string;
  avatarUrl?: string;
  password?: string;
  confirmPassword?: string;
}) => {
  successMessage.value = null;
  formError.value = null;
  loading.value = true;

  try {
    const response = await updateProfile({
      name: values.name,
      avatarUrl: values.avatarUrl,
      password: values.password || undefined
    });

    if (!response.ok) {
      throw new Error(response.error?.message ?? 'No fue posible actualizar el perfil.');
    }

    authStore.setSession(authStore.token!, response.data);
    successMessage.value = 'Perfil actualizado correctamente.';
  } catch (error) {
    formError.value = error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <section class="max-w-xl space-y-6">
    <header>
      <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Mi perfil</h1>
      <p class="mt-1 text-sm text-slate-500">Actualiza tu información personal y contraseña.</p>
    </header>

    <Form :initial-values="initialValues" :validation-schema="schema" class="space-y-5" @submit="handleSubmit">
      <Field name="name" v-slot="{ field, meta }">
        <BaseInput v-bind="field" label="Nombre" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="name" class="text-xs font-semibold text-rose-500" />

      <Field name="avatarUrl" v-slot="{ field, meta }">
        <BaseInput v-bind="field" label="Avatar (URL)" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="avatarUrl" class="text-xs font-semibold text-rose-500" />

      <Field name="password" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="password" label="Nueva contraseña" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <ErrorMessage name="password" class="text-xs font-semibold text-rose-500" />

      <Field name="confirmPassword" v-slot="{ field, meta }">
        <BaseInput
          v-bind="field"
          type="password"
          label="Confirmar contraseña"
          :error="meta.touched ? meta.errors[0] : undefined"
        />
      </Field>
      <ErrorMessage name="confirmPassword" class="text-xs font-semibold text-rose-500" />

      <div class="space-y-3">
        <BaseButton type="submit" :loading="loading">Guardar cambios</BaseButton>
        <BaseAlert v-if="successMessage" type="success">{{ successMessage }}</BaseAlert>
        <BaseAlert v-if="formError" type="error">{{ formError }}</BaseAlert>
      </div>
    </Form>
  </section>
</template>
