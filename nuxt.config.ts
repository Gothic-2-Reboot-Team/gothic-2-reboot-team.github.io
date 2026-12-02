import tailwindcss from '@tailwindcss/vite';
import { loadLocales } from './i18n/utils/loadLocales';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['@fontsource-variable/jetbrains-mono', '~/assets/css/main.css'],
  modules: ['@nuxt/eslint', '@nuxtjs/i18n'],
  components: [{ path: '~/components', ignore: ['ui/**'] }],
  devtools: { enabled: true },
  i18n: {
    locales: loadLocales(),
    strategy: 'prefix',
    defaultLocale: 'pl',
    detectBrowserLanguage: false,
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      sourcemap: false,
    },
  },
});
