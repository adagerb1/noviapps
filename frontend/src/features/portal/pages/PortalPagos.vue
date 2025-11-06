<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import BaseTable from '@/components/ui/BaseTable.vue';
import BaseBadge from '@/components/ui/BaseBadge.vue';
import BaseAlert from '@/components/ui/BaseAlert.vue';
import BaseButton from '@/components/ui/BaseButton.vue';
import BaseModal from '@/components/ui/BaseModal.vue';
import { formatCurrencyCOP, formatDate } from '@/utils/formatters';
import { usePortalStore } from '@/features/portal/stores/portal';
import { useIntegracionesStore } from '@/features/integraciones/stores/integraciones';
import { useUiStore } from '@/stores/ui';

const columns = [
  { key: 'rubro', label: 'Concepto' },
  { key: 'vence', label: 'Fecha' },
  { key: 'monto', label: 'Monto', align: 'right' as const },
  { key: 'estado', label: 'Estado', align: 'right' as const }
];

const statusColor: Record<string, string> = {
  pendiente: 'warning',
  abonado: 'info',
  pagado: 'success'
};

const portalStore = usePortalStore();
const integracionesStore = useIntegracionesStore();
const uiStore = useUiStore();
const showGatewayModal = ref(false);

const paymentEnabled = computed(() => integracionesStore.paymentsEnabled);
const paymentProvider = computed(() => integracionesStore.settings?.payments.provider ?? 'Pasarela de pagos');
const paymentNotes = computed(
  () => integracionesStore.settings?.payments.notes ?? 'Activa la pasarela para que la Novia pueda realizar pagos seguros en línea.'
);
const paymentSupportEmail = computed(() => integracionesStore.settings?.payments.supportEmail ?? 'soporte@pagos.com');
const paymentOnboardingUrl = computed(() => integracionesStore.settings?.payments.onboardingUrl ?? null);

onMounted(() => {
  void integracionesStore.ensureSettings();

  if (portalStore.pagos.length === 0) {
    portalStore.fetchResumen();
  }
});

const openGatewayModal = () => {
  showGatewayModal.value = true;

  if (!paymentEnabled.value) {
    uiStore.pushToast({
      title: 'Pasarela en configuración',
      message: 'Tatiana puede finalizar la vinculación desde Configuración → Integraciones.',
      type: 'info'
    });
  }
};

const launchPaymentGateway = () => {
  if (!paymentEnabled.value) {
    showGatewayModal.value = false;
    return;
  }

  if (paymentOnboardingUrl.value && typeof window !== 'undefined') {
    window.open(paymentOnboardingUrl.value, '_blank', 'noopener');
    uiStore.pushToast({
      title: 'Pasarela de pagos',
      message: 'Se abrió la página del proveedor en una nueva pestaña.',
      type: 'success'
    });
  } else {
    uiStore.pushToast({
      title: 'Pasarela de pagos',
      message: 'No hay URL configurada todavía. Contacta al proveedor para continuar la activación.',
      type: 'warning'
    });
  }
};
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-slate-900 dark:text-slate-50">Pagos del evento</h1>
        <p class="mt-1 text-sm text-slate-500">
          Consulta los pagos realizados y pendientes. Cualquier actualización se reflejará en tiempo real.
        </p>
      </div>
      <BaseButton
        size="sm"
        :variant="paymentEnabled ? 'primary' : 'secondary'"
        @click="openGatewayModal"
      >
        {{ paymentEnabled ? `Pagar en línea (${paymentProvider})` : 'Pasarela en configuración' }}
      </BaseButton>
    </header>

    <BaseAlert v-if="portalStore.error" type="error">{{ portalStore.error }}</BaseAlert>

    <BaseTable :columns="columns">
      <tr
        v-for="row in portalStore.pagos"
        :key="row.rubro"
        class="odd:bg-white even:bg-slate-50/70 dark:odd:bg-slate-900 dark:even:bg-slate-900/80"
      >
        <td class="px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-100">{{ row.rubro }}</td>
        <td class="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">{{ row.vence ? formatDate(row.vence) : '—' }}</td>
        <td class="px-4 py-3 text-right text-sm font-semibold text-slate-700 dark:text-slate-100">
          {{ formatCurrencyCOP(row.monto) }}
        </td>
        <td class="px-4 py-3 text-right">
          <BaseBadge :color="statusColor[row.estado]">{{ row.estado }}</BaseBadge>
        </td>
      </tr>
      <tr v-if="portalStore.pagos.length === 0">
        <td colspan="4" class="px-4 py-6 text-center text-sm text-slate-500">No hay pagos registrados.</td>
      </tr>
    </BaseTable>

    <BaseModal
      :model-value="showGatewayModal"
      title="Pagos en línea"
      size="md"
      @update:model-value="(value) => (showGatewayModal = value)"
    >
      <template #default>
        <div class="space-y-4 text-sm text-slate-600">
          <p v-if="paymentEnabled">
            La integración con <strong>{{ paymentProvider }}</strong> está activa. Al continuar serás redirigida a la pasarela para
            completar el pago con tu método preferido.
          </p>
          <p v-else>
            Estamos configurando la pasarela de pagos <strong>{{ paymentProvider }}</strong>. Tatiana podrá habilitarla desde el panel
            de administración una vez finalice la vinculación bancaria.
          </p>

          <p>
            {{ paymentNotes }}
          </p>

          <p class="text-xs text-slate-500">
            ¿Necesitas ayuda? Escríbenos a <a :href="`mailto:${paymentSupportEmail}`" class="text-primary-600 underline">{{
              paymentSupportEmail
            }}</a
            >.
          </p>
        </div>
      </template>

      <template #footer>
        <div class="flex flex-col gap-2 md:flex-row md:justify-end">
          <BaseButton variant="ghost" @click="showGatewayModal = false">Cerrar</BaseButton>
          <BaseButton :variant="paymentEnabled ? 'primary' : 'secondary'" @click="launchPaymentGateway">
            {{ paymentEnabled ? `Continuar con ${paymentProvider}` : 'Ver estado de integración' }}
          </BaseButton>
        </div>
      </template>
    </BaseModal>
  </section>
</template>
