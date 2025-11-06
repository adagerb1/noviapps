<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseModal from '@/components/ui/BaseModal.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import type { Interaction, InteractionStatus } from '@/services/api/types';
import { useInteraccionesStore } from '@/features/interacciones/stores/interacciones';
import { useIntegracionesStore } from '@/features/integraciones/stores/integraciones';
import { useUiStore } from '@/stores/ui';

const props = defineProps<{
  open: boolean;
  interaction: Interaction | null;
}>();

const emits = defineEmits<{ close: []; refreshed: []; statusChanged: [InteractionStatus] }>();

const store = useInteraccionesStore();
const integracionesStore = useIntegracionesStore();
const uiStore = useUiStore();
const comment = ref('');
const error = ref<string | null>(null);
const saving = ref(false);
const launchingWhatsapp = ref(false);

const statusOptions: { id: InteractionStatus; label: string }[] = [
  { id: 'abierta', label: 'Abierta' },
  { id: 'en_progreso', label: 'En progreso' },
  { id: 'resuelta', label: 'Resuelta' },
  { id: 'cerrada', label: 'Cerrada' }
];

const currentStatus = computed(() => props.interaction?.estado ?? 'abierta');
const emailEnabled = computed(() => integracionesStore.emailEnabled);
const whatsappEnabled = computed(() => integracionesStore.whatsappEnabled);
const sendingEmail = computed(() => integracionesStore.sendingEmail);

onMounted(() => {
  void integracionesStore.ensureSettings();
});

const changeStatus = async (estado: InteractionStatus) => {
  if (!props.interaction) return;
  saving.value = true;
  error.value = null;

  try {
    await store.changeStatus(props.interaction.id, estado);
    emits('statusChanged', estado);
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'No fue posible actualizar el estado.';
  } finally {
    saving.value = false;
  }
};

const submitComment = async () => {
  if (!props.interaction || !comment.value.trim()) {
    return;
  }

  saving.value = true;
  error.value = null;

  try {
    await store.addComment(props.interaction.id, {
      autor: { id: 1, name: 'Tatiana' },
      contenido: comment.value,
      visibilidad: 'interna'
    });
    comment.value = '';
    emits('refreshed');
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'No fue posible agregar el comentario.';
  } finally {
    saving.value = false;
  }
};

const sendEmailUpdate = async () => {
  if (!props.interaction) return;

  if (!emailEnabled.value) {
    uiStore.pushToast({
      title: 'Correo deshabilitado',
      message: 'Activa la integración de email desde Configuración > Integraciones.',
      type: 'warning'
    });
    return;
  }

  error.value = null;

  try {
    await integracionesStore.sendEmailNotification({
      resource: 'interaccion',
      resourceId: props.interaction.id,
      subject: `Actualización interacción #${props.interaction.id}: ${props.interaction.asunto}`,
      message: props.interaction.mensaje
    });

    uiStore.pushToast({
      title: 'Correo programado',
      message: 'Se envió la notificación a los destinatarios configurados.',
      type: 'success'
    });
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'No fue posible enviar la notificación por correo.';
  }
};

const openWhatsapp = () => {
  if (!props.interaction) return;

  if (!whatsappEnabled.value) {
    uiStore.pushToast({
      title: 'WhatsApp deshabilitado',
      message: 'Completa la vinculación de WhatsApp Cloud para habilitar esta acción.',
      type: 'warning'
    });
    return;
  }

  launchingWhatsapp.value = true;

  try {
    const summary = `Seguimiento a la interacción "${props.interaction.asunto}". Estado: ${props.interaction.estado}.`;
    const url = integracionesStore.buildWhatsappUrl(summary);

    if (url && typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener');
      uiStore.pushToast({
        title: 'WhatsApp Cloud',
        message: 'Se abrió una nueva pestaña para continuar la conversación.',
        type: 'info'
      });
    } else {
      uiStore.pushToast({
        title: 'WhatsApp',
        message: 'No fue posible generar el enlace de WhatsApp.',
        type: 'error'
      });
    }
  } finally {
    launchingWhatsapp.value = false;
  }
};
</script>

<template>
  <BaseModal
    :model-value="props.open"
    :title="props.interaction?.asunto ?? 'Interacción'"
    size="lg"
    @update:model-value="(value) => {
      if (!value) emits('close');
    }"
  >
    <template #default>
      <div v-if="props.interaction" class="space-y-5">
        <div class="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span class="rounded-full bg-primary-100 px-3 py-1 text-primary-700">{{ props.interaction.tipo }}</span>
          <span>Responsable: {{ props.interaction.responsable?.name ?? 'Sin asignar' }}</span>
          <span>Estado actual: <strong>{{ props.interaction.estado }}</strong></span>
          <span>Vence: {{ props.interaction.vence ? new Date(props.interaction.vence).toLocaleString() : '—' }}</span>
        </div>

        <p class="text-sm text-slate-600">{{ props.interaction.mensaje }}</p>

        <div class="space-y-3">
          <h3 class="text-sm font-semibold text-slate-700">Cambiar estado</h3>
          <div class="flex flex-wrap gap-2">
            <BaseButton
              v-for="status in statusOptions"
              :key="status.id"
              size="xs"
              :variant="status.id === currentStatus ? 'primary' : 'ghost'"
              :loading="saving && status.id === currentStatus"
              @click="changeStatus(status.id)"
            >
              {{ status.label }}
            </BaseButton>
          </div>
        </div>

        <section class="space-y-3">
          <h3 class="text-sm font-semibold text-slate-700">Comentarios</h3>
          <div
            v-for="commentItem in props.interaction.comentarios"
            :key="commentItem.id"
            class="rounded-lg bg-slate-50 p-3 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-200"
          >
            <p class="font-semibold text-slate-800 dark:text-slate-100">{{ commentItem.autor.name }}</p>
            <p>{{ commentItem.contenido }}</p>
            <p class="text-xs text-slate-400">{{ new Date(commentItem.createdAt).toLocaleString() }}</p>
          </div>
          <div class="space-y-2">
            <textarea
              v-model="comment"
              rows="3"
              class="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
              placeholder="Agregar comentario interno"
            />
            <BaseButton size="sm" :loading="saving" @click="submitComment">Guardar comentario</BaseButton>
          </div>
        </section>

        <section class="space-y-3">
          <h3 class="text-sm font-semibold text-slate-700">Integraciones</h3>
          <div class="flex flex-wrap gap-2">
            <BaseButton size="sm" variant="secondary" :loading="sendingEmail" :disabled="!emailEnabled" @click="sendEmailUpdate">
              Enviar correo
            </BaseButton>
            <BaseButton size="sm" variant="ghost" :disabled="!whatsappEnabled" :loading="launchingWhatsapp" @click="openWhatsapp">
              WhatsApp Cloud
            </BaseButton>
          </div>
          <p v-if="!emailEnabled" class="text-xs text-slate-500">
            Activa el envío de correos desde Configuración → Integraciones.
          </p>
          <p v-if="!whatsappEnabled" class="text-xs text-slate-500">
            El botón de WhatsApp se habilitará cuando se complete la vinculación oficial.
          </p>
        </section>

        <BaseAlert v-if="error" type="error">{{ error }}</BaseAlert>
      </div>
    </template>
  </BaseModal>
</template>
