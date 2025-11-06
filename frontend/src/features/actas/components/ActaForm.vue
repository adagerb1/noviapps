<script setup lang="ts">
import { Form, Field, ErrorMessage, FieldArray } from 'vee-validate';
import * as yup from 'yup';

import BaseInput from '@/components/ui/BaseInput.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import type { Acta } from '@/services/api/types';

const emits = defineEmits<{
  submit: [value: Partial<Acta>];
}>();

const schema = yup.object({
  consecutivo: yup.number().required('Consecutivo requerido'),
  fecha: yup.string().required(),
  horaInicio: yup.string().required(),
  horaFin: yup.string().required(),
  asistentes: yup.array().of(yup.string().required()).min(1),
  temas: yup.array().of(yup.string().required()).min(1),
  acuerdos: yup.array().of(yup.string().required()).min(1),
  tareas: yup.array().of(
    yup.object({
      desc: yup.string().required(),
      resp: yup.string().required(),
      vence: yup.string().required()
    })
  )
});
</script>

<template>
  <Form :validation-schema="schema" class="space-y-5" @submit="emits('submit', $event)">
    <div class="grid gap-3 md:grid-cols-2">
      <Field name="consecutivo" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="number" min="1" label="Consecutivo" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <Field name="fecha" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="date" label="Fecha" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <Field name="horaInicio" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="time" label="Hora inicio" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
      <Field name="horaFin" v-slot="{ field, meta }">
        <BaseInput v-bind="field" type="time" label="Hora fin" :error="meta.touched ? meta.errors[0] : undefined" />
      </Field>
    </div>

    <FieldArray name="asistentes" v-slot="{ fields, push, remove }">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-700">Asistentes</h3>
          <BaseButton size="xs" variant="ghost" @click="() => push('')">Agregar</BaseButton>
        </div>
        <div class="space-y-2">
          <div v-for="(_, index) in fields" :key="index" class="flex gap-2">
            <Field :name="`asistentes[${index}]`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" :label="`Nombre ${index + 1}`" class="flex-1" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <BaseButton size="xs" variant="ghost" @click="() => remove(index)">Quitar</BaseButton>
          </div>
        </div>
        <ErrorMessage name="asistentes" class="text-xs font-semibold text-rose-500" />
      </div>
    </FieldArray>

    <FieldArray name="temas" v-slot="{ fields, push, remove }">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-700">Temas</h3>
          <BaseButton size="xs" variant="ghost" @click="() => push('')">Agregar</BaseButton>
        </div>
        <div class="space-y-2">
          <div v-for="(_, index) in fields" :key="index" class="flex gap-2">
            <Field :name="`temas[${index}]`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" :label="`Tema ${index + 1}`" class="flex-1" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <BaseButton size="xs" variant="ghost" @click="() => remove(index)">Quitar</BaseButton>
          </div>
        </div>
      </div>
    </FieldArray>

    <FieldArray name="acuerdos" v-slot="{ fields, push, remove }">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-700">Acuerdos</h3>
          <BaseButton size="xs" variant="ghost" @click="() => push('')">Agregar</BaseButton>
        </div>
        <div class="space-y-2">
          <div v-for="(_, index) in fields" :key="index" class="flex gap-2">
            <Field :name="`acuerdos[${index}]`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" :label="`Acuerdo ${index + 1}`" class="flex-1" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <BaseButton size="xs" variant="ghost" @click="() => remove(index)">Quitar</BaseButton>
          </div>
        </div>
      </div>
    </FieldArray>

    <FieldArray name="tareas" v-slot="{ fields, push, remove }">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-slate-700">Tareas</h3>
          <BaseButton size="xs" variant="ghost" @click="() => push({ desc: '', resp: '', vence: '' })">Agregar</BaseButton>
        </div>
        <div class="space-y-3">
          <div v-for="(_, index) in fields" :key="index" class="grid gap-2 md:grid-cols-3">
            <Field :name="`tareas[${index}].desc`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" label="Descripción" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <Field :name="`tareas[${index}].resp`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" label="Responsable" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <Field :name="`tareas[${index}].vence`" v-slot="{ field, meta }">
              <BaseInput v-bind="field" type="date" label="Vencimiento" :error="meta.touched ? meta.errors[0] : undefined" />
            </Field>
            <BaseButton size="xs" variant="ghost" class="md:col-span-3 md:w-max" @click="() => remove(index)">Quitar</BaseButton>
          </div>
        </div>
      </div>
    </FieldArray>

    <BaseButton type="submit">Guardar acta</BaseButton>
  </Form>
</template>
