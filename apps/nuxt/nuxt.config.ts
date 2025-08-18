import process from "node:process";
import { SHARED_CONFIG } from "@moon-ecommerce/packages-shared";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "latest",
    devtools: { enabled: true },
    css: ["~/assets/css/tailwind.css"],
    vite: {
        plugins: [tailwindcss()],
        server: {
            fs: {
                strict: true,
            },
        },
        build: {
            sourcemap: false,
        },
    },
    components: [
        { path: "~/components" },
        { path: "~/components/common", pathPrefix: false },
        { path: "~/components/auth/modal", pathPrefix: false },
        { path: "~/components/emails/", pathPrefix: false },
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
        customRoutes: "config",
        pages: {
            admin: {
                "en-US": "/admin",
                "es-ES": "/administrador",
            },
            "admin-images": {
                "en-US": "/admin/images",
                "es-ES": "/administrador/imagenes",
            },
            "admin-collections": {
                "en-US": "/admin/collections",
                "es-ES": "/administrador/colecciones",
            },
            "admin-collections-id": {
                "en-US": "/admin/collections/[id]",
                "es-ES": "/administrador/colecciones/[id]",
            },
            collections: {
                "en-US": "/collections",
                "es-ES": "/colecciones",
            },
            "collections-id": {
                "en-US": "/collections/[id]",
                "es-ES": "/colecciones/[id]",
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
                "en-US": "/my-orders/[id]",
                "es-ES": "/mis-pedidos/[id]",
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
    veeValidate: {
        autoImports: false,
    },
    eslint: {
        config: {
            standalone: false,
        },
    },
    nitro: {
        imports: {
            dirs: ["./shared/utils/**"],
        },
        experimental: {
            websocket: true,
        },
        storage: {
            images: {
                driver: "fs",
                base: SHARED_CONFIG.storage.images.path,
            },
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
