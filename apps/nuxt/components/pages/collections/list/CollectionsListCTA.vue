<script setup lang="ts">
    import { ShoppingBag } from "lucide-vue-next";

    const { t } = useI18n({ useScope: "local" });
</script>

<template>
    <section
        class="py-20 bg-gradient-to-b from-purple-600 to-blue-600 rounded-lg"
    >
        <div class="container mx-auto px-4 text-center">
            <div class="max-w-3xl mx-auto space-y-6">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    {{ t("title") }}
                </h2>
                <p class="text-purple-100 text-lg">
                    {{ t("description") }}
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        class="bg-white text-purple-600 hover:bg-gray-100 cursor-pointer"
                        as-child
                    >
                        <NuxtLink>
                            <ShoppingBag class="mr-2 h-4 w-4" />
                            {{ t("button.explore_all_products") }}
                        </NuxtLink>
                    </Button>
                </div>
            </div>
        </div>
    </section>
</template>

<i18n lang="yaml">
es-ES:
    title: "¿No encuentras lo que buscas?"
    description: "Nuestro equipo de curadores está constantemente creando nuevas colecciones. Suscríbete para ser el primero en descubrir las próximas experiencias únicas."
    button:
        explore_all_products: "Explorar Todos los Productos"

en-US:
    title: "Can't find what you're looking for?"
    description: "Our team of curators is constantly creating new collections. Subscribe to be the first to discover upcoming unique experiences."
    button:
        explore_all_products: "Explore All Products"
</i18n>
