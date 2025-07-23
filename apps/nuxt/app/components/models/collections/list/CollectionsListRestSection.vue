<script setup lang="ts">
    import { ArrowRight } from "lucide-vue-next";

    const { restCollections } = useCollections();
    const { getGradient } = useGradients();
</script>

<template>
    <section class="py-20 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h2 class="text-3xl md:text-4xl font-bold mb-4">
                    {{ $t("models.collections.rest_section.title") }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    {{ $t("models.collections.rest_section.description") }}
                </p>
            </div>

            <div class="flex flex-wrap gap-6">
                <Card
                    v-for="(collection, index) in restCollections"
                    :key="collection.id"
                    class="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative h-64 basis-64 grow"
                >
                    <div
                        class="absolute inset-0 bg-gradient-to-$t z-0"
                        :class="getGradient(index)"
                    />

                    <CardContent
                        class="text-white z-10 absolute left-0 bottom-0 px-6 py-4"
                    >
                        <div class="flex items-center space-x-2 mb-2">
                            <span class="text-xs font-medium opacity-90">{{
                                $t(
                                    "models.collections.rest_section.badge.product_count",
                                    {
                                        count: collection.productCount,
                                    },
                                )
                            }}</span>
                        </div>
                        <h3 class="font-bold text-xl mb-2">
                            {{ collection.translations.name }}
                        </h3>
                        <p class="text-sm opacity-90 line-clamp-2">
                            {{ collection.translations.description }}
                        </p>

                        <div class="flex items-center justify-between mt-4">
                            <Button
                                size="sm"
                                class="bg-white/20 hover:bg-white/30 text-white border-0 opacity-0 group-hover:opacity-100 transition-opacity"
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
                                    {{
                                        $t(
                                            "models.collections.rest_section.button.view_more",
                                        )
                                    }}
                                    <ArrowRight class="ml-1 h-3 w-3" />
                                </NuxtLink>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
</template>
