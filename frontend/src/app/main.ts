import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';
import { i18n } from './i18n';
import { setupValidation } from './validation';
import { registerApiInterceptors } from '@/services/api/interceptors';
import { useAuthStore } from '@/stores/auth';
import { useUiStore } from '@/stores/ui';

import '@/styles/tailwind.css';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);
app.use(i18n);

registerApiInterceptors(pinia);

const uiStore = useUiStore(pinia);
uiStore.initializeTheme();

const authStore = useAuthStore(pinia);
authStore.hydrateFromStorage();

setupValidation();

app.mount('#app');
