<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import AppShell from './AppShell.vue';
import AuthLayout from './AuthLayout.vue';
import PortalNoviaLayout from './PortalNoviaLayout.vue';

const route = useRoute();

const layoutComponent = computed(() => {
  const layoutKey = (route.meta.layout as string | undefined) ?? 'app';
  switch (layoutKey) {
    case 'auth':
      return AuthLayout;
    case 'portal':
      return PortalNoviaLayout;
    default:
      return AppShell;
  }
});
</script>

<template>
  <component :is="layoutComponent">
    <slot />
  </component>
</template>
