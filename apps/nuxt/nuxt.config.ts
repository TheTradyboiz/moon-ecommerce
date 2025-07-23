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
    ],
    imports: {
        dirs: ["composables/**", "./shared/utils/**"],
        imports: [{ from: "vue-sonner", name: "toast" }],
    },
    modules: [
        "@nuxt/devtools",
        "@nuxt/eslint",
        "@nuxt/image",
        "@nuxtjs/i18n",
        "shadcn-nuxt",
        "@nuxtjs/color-mode",
        "@vueuse/nuxt",
        "nuxt-auth-utils",
        "@vee-validate/nuxt",
        "nuxt-prepare",
        "@pinia/nuxt",
    ],
    i18n: {
        baseUrl: process.env.BASE_URL,
        skipSettingLocaleOnNavigate: false,
        detectBrowserLanguage: {
            useCookie: true,
            redirectOn: "root",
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
        customRoutes: "config",
        pages: {
            "admin-images": {
                "en-US": "/admin/images",
                "es-ES": "/administrador/imagenes",
            },
            collections: {
                "en-US": "/collections",
                "es-ES": "/colecciones",
            },
            "collections-id": {
                "en-US": "/collection/[id]",
                "es-ES": "/coleccion/[id]",
            },
            "products-id": {
                "en-US": "/product/[id]",
                "es-ES": "/producto/[id]",
            },
            "shopping-bag": {
                "en-US": "/shopping-bag",
                "es-ES": "/carrito",
            },
            orders: {
                "en-US": "/my-orders",
                "es-ES": "/mis-pedidos",
            },
            "orders-id": {
                "en-US": "/order/[id]",
                "es-ES": "/pedido/[id]",
            },
        },
    },
    shadcn: {
        prefix: "",
        componentDir: "~/components/ui",
    },
    colorMode: {
        classSuffix: "",
        storageKey: `${process.env.PAGE_NAME}-color-mode`,
    },
    "vee-validate": {
        autoImports: false,
    },
    nitro: {
        imports: {
            dirs: ["./shared/utils/**"],
        },
        experimental: {
            websocket: true,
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
