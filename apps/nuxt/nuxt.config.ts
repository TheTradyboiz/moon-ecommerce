// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-05-15",
    devtools: { enabled: true },
    modules: ["@nuxt/eslint", "@nuxtjs/i18n"],
    i18n: {
        baseUrl: process.env.BASE_URL,
        skipSettingLocaleOnNavigate: true,
        detectBrowserLanguage: {
            useCookie: true,
            redirectOn: "no prefix",
            fallbackLocale: "en-US",
        },
        defaultLocale: "en-US",
        strategy: "prefix",
        lazy: false,
        locales: [
            {
                code: "en-US",
                language: "en-US",
                file: "en-US.json",
            },
            {
                code: "es-ES",
                language: "es-ES",
                file: "es-ES.json",
            },
        ],
        bundle: {
            optimizeTranslationDirective: true,
        },
    },
});
