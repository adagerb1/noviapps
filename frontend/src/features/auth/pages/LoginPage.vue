<script setup lang="ts">
import { Form, Field, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import BaseButton from '@/components/ui/BaseButton.vue';
import BaseInput from '@/components/ui/BaseInput.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const loading = ref(false);
const formError = ref<string | null>(null);

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required()
});

const handleSubmit = async (values: { email: string; password: string }) => {
  loading.value = true;
  formError.value = null;

  try {
    await authStore.login(values);
    const redirectTo = (route.query.redirect as string | undefined) ?? '/';
    await router.push(redirectTo);
  } catch (error) {
    formError.value = error instanceof Error ? error.message : 'No fue posible iniciar sesión.';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <Form :validation-schema="schema" @submit="handleSubmit" class="space-y-6">
    <div class="space-y-5">
      <div>
        <Field name="email" v-slot="{ field, meta }">
          <BaseInput
            v-bind="field"
            id="email"
            label="Correo electrónico"
            type="email"
            :error="meta.touched ? meta.errors[0] : undefined"
          />
        </Field>
        <ErrorMessage name="email" class="mt-1 text-xs font-semibold text-rose-500" />
      </div>
      <div>
        <Field name="password" v-slot="{ field, meta }">
          <BaseInput
            v-bind="field"
            id="password"
            label="Contraseña"
            type="password"
            :error="meta.touched ? meta.errors[0] : undefined"
          />
        </Field>
        <ErrorMessage name="password" class="mt-1 text-xs font-semibold text-rose-500" />
      </div>
    </div>

    <BaseAlert v-if="formError" type="error">{{ formError }}</BaseAlert>

    <BaseButton type="submit" block :loading="loading">Iniciar sesión</BaseButton>
  </Form>
</template>
