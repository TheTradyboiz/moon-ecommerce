<script setup lang="ts">
    import { Zap, ArrowRight } from "lucide-vue-next";

    const { t } = useI18n({ useScope: "local" });
</script>

<template>
    <section class="py-20 md:py-32">
        <div class="container relative px-4">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="space-y-8">
                    <div class="space-y-4">
                        <Badge
                            class="bg-purple-100 text-purple-700 hover:bg-purple-200"
                        >
                            <Zap class="h-3 w-3 mr-1" />
                            {{ t("badge") }}
                        </Badge>
                        <h1
                            class="text-4xl md:text-6xl font-bold tracking-tight"
                        >
                            {{ t("title_pre") }}
                            <span
                                class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
                            >
                                {{ t("title_highlight") }}
                            </span>
                        </h1>
                        <p
                            class="text-xl text-gray-600 dark:text-gray-200/80 max-w-lg"
                        >
                            {{ t("description") }}
                        </p>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-4">
                        <Button
                            size="lg"
                            class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        >
                            {{ t("explore_products") }}
                            <ArrowRight class="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="lg" as-child>
                            <NuxtLink
                                :to="$localeRoute({ path: '/collections' })"
                            >
                                {{ t("view_collections") }}
                            </NuxtLink>
                        </Button>
                    </div>
                </div>

                <div class="flex items-center justify-center">
                    <NuxtImg
                        src="/placeholder.svg"
                        :alt="t('image_alt')"
                        class="rounded-2xl shadow-2xl"
                    />
                </div>
            </div>
        </div>
    </section>
</template>

<i18n lang="yaml">
es-ES:
    badge: "Nuevo en ShopFlow"
    title_pre: "Descubre tu"
    title_highlight: "estilo único"
    description: "Explora miles de productos cuidadosamente seleccionados. Desde moda hasta tecnología, encuentra todo lo que necesitas en un solo lugar."
    explore_products: "Explorar Productos"
    view_collections: "Ver Colecciones"
    image_alt: "Producto principal"

en-US:
    badge: "New at ShopFlow"
    title_pre: "Discover your"
    title_highlight: "unique style"
    description: "Explore thousands of carefully selected products. From fashion to technology, find everything you need in one place."
    explore_products: "Explore Products"
    view_collections: "View Collections"
    image_alt: "Hero Product"
</i18n>
