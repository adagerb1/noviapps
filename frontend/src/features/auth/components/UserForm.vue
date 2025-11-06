<script setup lang="ts">
import { computed } from 'vue';
import { Field, Form, ErrorMessage } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import type { UserRole } from '@/services/api/types';

const props = defineProps<{
  loading?: boolean;
  initialRoles?: UserRole[];
}>();

const emits = defineEmits<{
  submit: [value: { name: string; email: string; password?: string; roles: UserRole[] }];
}>();

const schema = yup.object({
  name: yup.string().required('El nombre es obligatorio'),
  email: yup.string().email('Correo inválido').required('El correo es obligatorio'),
  password: yup.string().optional(),
  roles: yup.array().of(yup.mixed<UserRole>().oneOf(['admin', 'empleada', 'novia'])).min(1, 'Selecciona al menos un rol')
});

const roleOptions: { id: UserRole; label: string }[] = [
  { id: 'admin', label: 'Admin' },
  { id: 'empleada', label: 'Operativo' },
  { id: 'novia', label: 'Novia' }
];

const initialValues = computed(() => ({
  name: '',
  email: '',
  password: '',
  roles: props.initialRoles ?? ['empleada']
}));
</script>

<template>
  <Form :validation-schema="schema" :initial-values="initialValues" class="space-y-5" @submit="emits('submit', $event)">
    <Field name="name" v-slot="{ field, meta }">
      <BaseInput v-bind="field" label="Nombre" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="name" class="text-xs font-semibold text-rose-500" />

    <Field name="email" v-slot="{ field, meta }">
      <BaseInput v-bind="field" type="email" label="Correo" :error="meta.touched ? meta.errors[0] : undefined" />
    </Field>
    <ErrorMessage name="email" class="text-xs font-semibold text-rose-500" />

    <Field name="password" v-slot="{ field, meta }">
      <BaseInput
        v-bind="field"
        type="password"
        label="Contraseña temporal"
        autocomplete="new-password"
        :error="meta.touched ? meta.errors[0] : undefined"
        hint="Si se omite, se enviará un enlace de activación."
      />
    </Field>
    <ErrorMessage name="password" class="text-xs font-semibold text-rose-500" />

    <Field name="roles" v-slot="{ field, meta }">
      <fieldset class="space-y-2">
        <legend class="text-sm font-semibold text-slate-700 dark:text-slate-200">Roles</legend>
        <div class="flex flex-wrap gap-3">
          <label v-for="role in roleOptions" :key="role.id" class="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              :value="role.id"
              v-model="field.value"
            />
            {{ role.label }}
          </label>
        </div>
        <p v-if="meta.touched && meta.errors[0]" class="text-xs font-semibold text-rose-500">{{ meta.errors[0] }}</p>
      </fieldset>
    </Field>

    <BaseButton type="submit" block :loading="props.loading">Guardar usuario</BaseButton>
  </Form>
</template>
