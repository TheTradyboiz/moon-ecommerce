import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "latest",
    devtools: { enabled: true },
    css: ["~/assets/css/tailwind.css"],
    vite: {
        plugins: [tailwindcss()],
    },
    components: [
        { path: "~/components" },
        { path: "~/components/common", prefix: "", pathPrefix: false },
        { path: "~/components/auth/modal", pathPrefix: false },
        { path: "~/components/emails/", prefix: "", pathPrefix: false },
        { path: "~/components/admin/models", pathPrefix: false },
        { path: "~/components/pages/", pathPrefix: false },
    ],
    imports: {
        dirs: ["composables/**"],
        imports: [{ from: "vue-sonner", name: "toast" }],
    },
    modules: [
        "@nuxt/eslint",
        "@nuxt/image",
        "@nuxtjs/i18n",
        "shadcn-nuxt",
        "@nuxtjs/color-mode",
        "@vueuse/nuxt",
        "nuxt-auth-utils",
        "@vee-validate/nuxt",
        "nuxt-prepare",
    ],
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
                language: "English",
                file: "en-US.json",
            },
            {
                code: "es-ES",
                language: "Español",
                file: "es-ES.json",
            },
        ],
        bundle: {
            optimizeTranslationDirective: true,
        },
    },
    shadcn: {
        prefix: "",
        componentDir: "./components/ui",
    },
    colorMode: {
        classSuffix: "",
        storageKey: `${process.env.PAGE_NAME}-color-mode`,
    },
    "vee-validate": {
        autoImports: false,
    },
    nitro: {
        experimental: {
            websocket: true,
        },
        $production: {
            baseURL: process.env.BASE_URL,
        },
    },
    runtimeConfig: {
        gmailUser: process.env.GMAIL_USER,
        gmailAppPassword: process.env.GMAIL_APP_PASSWORD,
        public: {
            pageName: process.env.PAGE_NAME,
        },
    },
});
