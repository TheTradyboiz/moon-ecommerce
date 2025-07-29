<script setup lang="ts">
    // TODO: i18n

    import { ArrowLeft, ArrowRight } from "lucide-vue-next";

    definePageMeta({
        title: "pages.shopping_bag.title",
        breadcrumb: {
            type: "item",
            label: "pages.shopping_bag.title",
            parent: {
                type: "link",
            },
        },
    });

    const { $eventBus } = useNuxtApp();
    const { createOrder } = useOrders();
    const { loading } = useLoading();

    const { data, refresh } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });

    const multistep = useMultistep([
        {
            loader: () =>
                import(
                    "~/components/models/shopping-bag/ShoppingBagAddress.vue"
                ),
            key: "shopping-bag:address",
        },
        {
            loader: () =>
                import(
                    "~/components/models/shopping-bag/ShoppingBagSummary.vue"
                ),
            key: "shopping-bag:summary",
        },
    ]);

    const productQuantities = ref(new Map<number, number>());
    const hasMixedCurrencies = ref(false);

    const parsedData = computed(() => {
        if (!data.value) return;

        return data.value.data.map((product) => ({
            ...product,
            createdAt: new Date(product.createdAt),
            updatedAt: new Date(product.updatedAt),
            categories: product.categories.map((category) => ({
                ...category,
                createdAt: new Date(category.createdAt),
            })),
            mainImage: {
                ...product.mainImage,
                createdAt: new Date(product.mainImage.createdAt),
            },
            translations: product.translations.map((translation) => ({
                ...translation,
                specs: translation.specs as Models.Product.Specs.Union[],
            })),
            ratings: { ...product.ratings },
        }));
    });

    onMounted(() => {
        watchEffect(() => {
            if (parsedData.value) {
                productQuantities.value = new Map(
                    parsedData.value.map((product) => [
                        product.id,
                        product.quantity,
                    ]),
                );

                const currencies = new Set(
                    parsedData.value.map((p) => p.currency),
                );

                hasMixedCurrencies.value = currencies.size > 1;
            }
        });

        $eventBus.on("shopping-bag:update", () => refresh());
    });

    onBeforeUnmount(() => {
        $eventBus.off("shopping-bag:update");
    });
</script>

<template>
    <ModelsShoppingBagEmpty v-if="!data?.data || data.data.length === 0" />

    <div v-else class="mx-auto container px-4 py-8 h-full">
        <div class="grid lg:grid-cols-3 gap-8 lg:h-full">
            <div class="lg:col-span-2 space-y-6">
                <div class="flex items-center justify-between">
                    <h1 class="text-3xl font-bold">Tu Carrito</h1>
                    <div class="sr-only">Just for announcements</div>
                </div>

                <div class="space-y-4">
                    <ModelsShoppingBagProductCard
                        v-for="product in parsedData"
                        :key="product.id"
                        :product="product"
                        :product-quantities="productQuantities"
                    />
                </div>
            </div>

            <div class="space-y-2">
                <template
                    v-if="
                        multistep.current.value &&
                        multistep.current.value.component
                    "
                >
                    <component
                        :is="multistep.current.value.component"
                        v-bind="multistep.current.value.props"
                        @valid="multistep.state.value = 'valid'"
                        @iddle="multistep.state.value = 'iddle'"
                        @force-back="
                            () => {
                                if (multistep.hasPrev.value) {
                                    multistep.prev();
                                    multistep.state.value = 'error';
                                }
                            }
                        "
                    >
                        <template #controls>
                            <template
                                v-if="
                                    multistep.currentIndex.value !==
                                    multistep.steps.value.length - 1
                                "
                            >
                                <div
                                    class="flex items-center justify-end space-x-2"
                                >
                                    <Button
                                        variant="outline"
                                        :disabled="!multistep.hasPrev.value"
                                        @click="multistep.prev"
                                    >
                                        <ArrowLeft />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        :disabled="!multistep.hasNext.value"
                                        @click="multistep.next"
                                    >
                                        <ArrowRight />
                                    </Button>
                                </div>
                            </template>
                            <template v-else>
                                <div class="flex items-center space-x-2">
                                    <Button
                                        variant="outline"
                                        :disabled="!multistep.hasPrev.value"
                                        @click="multistep.prev"
                                    >
                                        <ArrowLeft />
                                    </Button>

                                    <Button
                                        :disabled="loading"
                                        class="grow bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-colors"
                                        @click="createOrder"
                                    >
                                        <template v-if="loading">
                                            <div
                                                class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                                            />
                                        </template>

                                        {{
                                            $t(
                                                "models.shopping_bag.shipping.place_order",
                                            )
                                        }}
                                    </Button>
                                </div>
                            </template>
                        </template>
                    </component>
                </template>
            </div>
        </div>
    </div>
</template>
