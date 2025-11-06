<script setup lang="ts">
import AppLayout from './layouts/AppLayout.vue';
import AppToaster from '@/components/ui/AppToaster.vue';
</script>

<template>
  <AppLayout>
    <RouterView />
  </AppLayout>
  <AppToaster />
</template>
