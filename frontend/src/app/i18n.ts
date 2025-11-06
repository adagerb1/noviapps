import { createI18n } from 'vue-i18n';

const messages = {
  es: {
    welcome: 'Bienvenida, {name}'
  },
  en: {
    welcome: 'Welcome, {name}'
  }
};

export const i18n = createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'es',
  messages
});
