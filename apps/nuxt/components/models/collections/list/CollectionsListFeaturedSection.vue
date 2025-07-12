<script setup lang="ts">
    /**
     * TODO
     * This still requires some work
     *
     */

    import { ArrowRight } from "lucide-vue-next";

    const { t } = useI18n({ useScope: "local" });
    const { featuredCollections } = useCollections();
</script>

<template>
    <section class="py-8">
        <div class="container mx-auto px-4">
            <div class="space-y-8">
                <div
                    v-for="(collection, index) in featuredCollections"
                    :key="collection.id"
                    class="w-full border shadow-lg hover:shadow-2xl transition-all duration-500 grid grid-cols-1 sm:grid-cols-2 rounded-lg aspect-video"
                >
                    <div
                        class="relative group"
                        :class="{ 'lg:order-2': index % 2 === 1 }"
                    >
                        <div
                            class="w-full h-full overflow-hidden rounded-t-lg sm:rounded-t-none sm:rounded-l-lg sm:rounded-r-none"
                            :class="{
                                'lg:rounded-l-none lg:rounded-r-lg':
                                    index % 2 === 1,
                            }"
                        >
                            <NuxtImg
                                :src="collection.mainImage.image"
                                class="w-full h-full object-cover"
                            />
                        </div>

                        <div class="absolute top-6 right-6">
                            <Badge class="font-semibold">
                                {{
                                    t("badge.created_at", {
                                        date: new Date(
                                            collection.createdAt,
                                        ).toDateString(),
                                    })
                                }}
                            </Badge>
                        </div>

                        <div class="absolute left-6 bottom-6">
                            <Badge class="font-semibold">
                                {{
                                    t("badge.product_count", {
                                        count: collection.productCount,
                                    })
                                }}
                            </Badge>
                        </div>
                    </div>

                    <div
                        class="grow flex items-center justify-center flex-col px-6 py-8 lg:p-12"
                        :class="{ 'lg:order-1': index % 2 === 1 }"
                    >
                        <div class="space-y-6 w-full">
                            <div>
                                <h2 class="text-3xl lg:text-4xl font-bold mb-2">
                                    {{ collection.translations.name }}
                                </h2>
                                <p
                                    class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-6"
                                >
                                    {{ collection.translations.description }}
                                </p>
                            </div>

                            <div>
                                <Button
                                    class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 dark:text-white"
                                    as-child
                                >
                                    <NuxtLink
                                        :to="
                                            $localeRoute({
                                                name: 'collections-id',
                                                params: { id: collection.id },
                                            })
                                        "
                                    >
                                        {{ t("button.explore_collection") }}
                                        <ArrowRight class="ml-2 h-4 w-4" />
                                    </NuxtLink>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<i18n lang="yaml">
es-ES:
    button:
        explore_collection: "Explorar Colección"
    badge:
        product_count: "{count} Productos"
        created_at: "Creado el {date}"

en-US:
    button:
        explore_collection: "Explore Collection"
    badge:
        product_count: "{count} Products"
        created_at: "Created on {date}"
</i18n>
