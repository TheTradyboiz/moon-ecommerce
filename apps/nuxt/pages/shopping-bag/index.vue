<script setup lang="ts">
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

    const { data, refresh } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });

    const productQuantities = ref(new Map<number, number>());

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
            }
        });

        $eventBus.on("shopping-bag:update", () => refresh());
    });

    onBeforeUnmount(() => {
        $eventBus.off("shopping-bag:update");
    });
</script>

<template>
    <ShoppingBagEmpty v-if="!data?.data || data.data.length === 0" />

    <div v-else class="container px-4 py-8 h-full">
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

            <div class="h-full border shadow-md rounded-lg p-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. At
                expedita ipsum fugiat officia in! Quod illo sed rem architecto
                iure enim aspernatur dignissimos quisquam assumenda impedit
                inventore laudantium, dolor repellendus.
            </div>
        </div>
    </div>
</template>
