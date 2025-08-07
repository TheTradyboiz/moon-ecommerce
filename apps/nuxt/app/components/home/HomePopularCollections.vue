<script setup lang="ts">
    import { ChevronRight } from "lucide-vue-next";

    const { locale } = useI18n();
    const { getGradient } = useGradients();

    const { data, status } = useLazyFetch("/api/data/collections/popular", {
        method: "get",
    });

    const localizedCollections = computed(() =>
        data.value?.data
            .map((collection) => {
                const translation = collection.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return undefined;

                return {
                    ...collection,
                    translations: translation,
                };
            })
            .filter((collection) => collection !== undefined),
    );
</script>

<template>
    <section class="py-20">
        <div class="container px-4">
            <div class="text-center mb-12">
                <h2 class="text-3xl md:text-4xl font-bold mb-4">
                    {{ $t("components.home.popular_collections.title") }}
                </h2>
                <p class="text-gray-600 max-w-2xl mx-auto">
                    {{ $t("components.home.popular_collections.description") }}
                </p>
            </div>

            <div class="flex flex-wrap gap-6">
                <AsyncWrapper :status="status">
                    <template #pending>
                        <Card
                            v-for="_ in 4"
                            :key="_"
                            class="h-32 grow flex justify-end"
                        >
                            <div class="px-4">
                                <Skeleton class="w-full h-7" />
                                <Skeleton class="w-full h-5" />
                            </div>
                        </Card>
                    </template>
                    <template #default>
                        <Card
                            v-for="(collection, index) in localizedCollections"
                            :key="collection.id"
                            class="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative flex justify-end h-32 grow bg-gradient-to-t"
                            :class="getGradient(index)"
                        >
                            <ChevronRight
                                class="absolute top-4 right-4 h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            />

                            <div class="text-white px-4">
                                <h3 class="text-xl opacity-90 font-bold">
                                    {{ collection.translations.name }}
                                </h3>
                                <p class="text-sm opacity-90">
                                    {{ collection.productCount }}
                                    <span>{{
                                        $t(
                                            "components.home.popular_collections.products_label",
                                        )
                                    }}</span>
                                </p>
                            </div>
                        </Card>
                    </template>
                </AsyncWrapper>
            </div>
        </div>
    </section>
</template>
