<script setup lang="ts">
    import currency from "currency.js";
    import { ShoppingBag, ArrowRight, Trash } from "lucide-vue-next";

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
    const { t, locale } = useI18n();

    const { data, refresh } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });

    const productQuantities = ref(new Map<number, number>());

    const localizedData = computed(() => {
        if (!data.value) return;

        return data.value.data.map((product) => {
            const localizedCategories = product.categories
                .map((category) => {
                    const translation = category.translations.find(
                        (t) => t.locale === locale.value,
                    );

                    return {
                        ...category,
                        createdAt: new Date(category.createdAt),
                        translations: translation,
                    };
                })
                .filter(
                    (category): category is Models.Category.Localized =>
                        category.translations !== undefined,
                );

            const translation = product.translations.find(
                (t) => t.locale === locale.value,
            );

            return {
                ...product,
                categories: localizedCategories,
                translations: translation,
                fullPrice: currency(product.fullPrice),
                discount: currency(product.discount),
            };
        });
    });

    function deleteProduct({ id }: Pick<Models.Product.Base, "id">) {
        $fetch("/api/data/shopping-bag/delete-product", {
            method: "DELETE",
            body: {
                productId: id,
            },
        })
            .then((response) => {
                if (response.code !== "product-deleted") return;

                $eventBus.emit("shopping-bag:update");
            })
            .catch((error) =>
                useServerErrorToast().handle(error, {
                    handler: {
                        delete_error: {
                            title: t(
                                "models.shopping_bag.delete_product.error.title",
                            ),
                        },
                    },
                }),
            );
    }

    onMounted(() => {
        watchEffect(() => {
            if (localizedData.value) {
                productQuantities.value = new Map(
                    localizedData.value.map((product) => [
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
    <div
        v-if="data?.data.length === 0"
        class="h-full flex items-center justify-center"
    >
        <div class="container px-4 py-16">
            <div class="max-w-2xl mx-auto text-center space-y-8">
                <div
                    class="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto"
                >
                    <ShoppingBag class="h-16 w-16 text-gray-400" />
                </div>
                <div class="space-y-4">
                    <h1 class="text-3xl font-bold">Tu carrito está vacío</h1>
                    <p class="text-gray-600 text-lg">
                        ¡Descubre nuestros productos increíbles y comienza a
                        llenar tu carrito!
                    </p>
                </div>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        as-child
                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                        <NuxtLink href="/collections">
                            Explorar Colecciones
                            <ArrowRight class="ml-2 h-4 w-4" />
                        </NuxtLink>
                    </Button>
                    <Button size="lg" variant="outline" as-child>
                        <NuxtLink href="/">Volver al Inicio</NuxtLink>
                    </Button>
                </div>
            </div>
        </div>
    </div>
    <div v-else class="container px-4 py-8 h-full">
        <div class="grid lg:grid-cols-3 gap-8 lg:h-full">
            <div class="lg:col-span-2 space-y-6">
                <div class="flex items-center justify-between">
                    <h1 class="text-3xl font-bold">Tu Carrito</h1>
                    <div class="sr-only">Just for announcements</div>
                </div>

                <div class="space-y-4">
                    <div
                        v-for="product in localizedData"
                        :key="product.id"
                        class="border shadow-md rounded-lg flex flex-col sm:flex-row group"
                    >
                        <div class="flex-shrink-0 w-full sm:w-42">
                            <NuxtImg
                                :src="product.mainImage.image"
                                class="h-64 sm:h-full w-full object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
                            />
                        </div>

                        <div
                            class="flex-1 p-4 flex flex-col items-start space-y-3"
                        >
                            <div
                                class="w-full flex items-start justify-between"
                            >
                                <div class="flex flex-col space-y-1">
                                    <h3 class="text-lg font-semibold">
                                        {{ product.translations?.name }}
                                    </h3>

                                    <div class="flex flex-wrap gap-2">
                                        <Badge
                                            v-for="category in product.categories"
                                            :key="category.id"
                                            variant="secondary"
                                            class="bg-purple-100 text-purple-700"
                                        >
                                            {{ category.translations.name }}
                                        </Badge>
                                    </div>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    class="hover:text-red-500 transition-colors hover:bg-gray-100/10 cursor-pointer"
                                    @click="deleteProduct({ id: product.id })"
                                >
                                    <Trash class="size-4" />
                                </Button>
                            </div>

                            <div class="flex items-center space-x-2">
                                <template v-if="product.discount.value !== 0">
                                    <span
                                        class="font-bold text-lg group-hover:text-purple-600 transition-colors"
                                    >
                                        {{
                                            product.fullPrice
                                                .multiply(
                                                    1 - product.discount.value,
                                                )
                                                .format()
                                        }}
                                    </span>
                                </template>

                                <template v-else>
                                    <span class="font-semibold text-lg">
                                        {{ product.fullPrice.format() }}
                                    </span>
                                </template>

                                <div class="font-semibold">
                                    {{ product.currency }}
                                </div>

                                <template v-if="product.discount.value !== 0">
                                    <Badge class="bg-rose-500">
                                        -
                                        {{
                                            product.discount
                                                .multiply(100)
                                                .value.toFixed(0)
                                        }}%
                                    </Badge>
                                </template>
                            </div>

                            <div
                                class="w-full flex items-center justify-between space-x-2"
                            >
                                <ModelsProductsQuantitySelector
                                    :label="false"
                                    :model-value="
                                        productQuantities.get(product.id)
                                    "
                                    :max-quantity="
                                        product.quantityInInventory -
                                        product.reservedQuantity
                                    "
                                    @update:model-value="
                                        (value) =>
                                            productQuantities.set(
                                                product.id,
                                                value,
                                            )
                                    "
                                />

                                <ModelsProductsAddToCartButton
                                    v-if="
                                        product.quantity !==
                                        productQuantities.get(product.id)
                                    "
                                    class="h-full"
                                    :status="product.status"
                                    :product-id="product.id"
                                    :quantity="
                                        productQuantities.get(product.id) ||
                                        product.quantity
                                    "
                                    message="models.shopping_bag.update_product_quantity"
                                />
                            </div>
                        </div>
                    </div>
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
