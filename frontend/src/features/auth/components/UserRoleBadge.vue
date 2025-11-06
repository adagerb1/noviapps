<script setup lang="ts">
import BaseBadge from '@/components/ui/BaseBadge.vue';
import type { UserRole } from '@/services/api/types';

const props = defineProps<{ role: UserRole }>();

const labels: Record<UserRole, string> = {
  admin: 'Admin',
  empleada: 'Operativo',
  novia: 'Novia'
};

const colors: Record<UserRole, string> = {
  admin: 'primary',
  empleada: 'info',
  novia: 'warning'
};
</script>

<template>
  <BaseBadge :color="colors[props.role]">{{ labels[props.role] }}</BaseBadge>
</template>
