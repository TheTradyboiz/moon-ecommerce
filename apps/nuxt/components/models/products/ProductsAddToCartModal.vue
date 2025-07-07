<script setup lang="ts">
    import { X, Clock } from "lucide-vue-next";
    import type { H3Error } from "h3";

    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();

    const { t } = useI18n({ useScope: "local" });
    const { $eventBus } = useNuxtApp();
    const { loading } = useLoading();
    const modal = useModal();

    const quantity = ref<number>(1);
    const total = computed(() => {
        return product.fullPrice
            .multiply(1 - product.discount.value)
            .multiply(quantity.value);
    });

    function addToCart() {
        loading.value = true;

        $fetch("/api/data/shopping-bag/add-product", {
            method: "POST",
            body: {
                productId: product.id,
                quantity: quantity.value,
            },
        })
            .then((response) => {
                modal.open.value = false;

                if (response.code === "product-added") {
                    toast.success(t("add_product.added.title"), {
                        description: t("add_product.added.description"),
                    });

                    $eventBus.emit("shopping-bag:product-count:refresh");

                    return;
                }

                if (response.code === "product-updated") {
                    toast.warning(t("add_product.updated.title"), {
                        description: t("add_product.updated.description"),
                    });

                    return;
                }
            })
            .catch((error: H3Error) => useServerErrorToast().handle(error))
            .finally(() => (loading.value = false));
    }
</script>

<template>
    <DialogContent class="max-w-[80dvw] sm:max-w-[65dvw] w-full max-h-[90vh]">
        <DialogHeader />

        <div class="space-y-6">
            <ModelsProductsAddToCartModalHeader :product="product" />
            <ModelsProductsAddToCartModalCategories :product="product" />
            <ModelsProductsAddToCartModalAvailability :product="product" />

            <div v-if="product.status === 'in-stock'" class="space-y-4">
                <ModelsProductsAddToCartModalQuantitySelector
                    v-model:model-value="quantity"
                    :max-quantity="product.quantityInInventory"
                />

                <div class="bg-gray-50 dark:bg-gray-800/40 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <span class="text-lg font-semibold select-none"
                            >{{ t("products.total_label") }}:</span
                        >
                        <span class="text-2xl font-bold text-purple-600">{{
                            total.format()
                        }}</span>
                    </div>
                </div>
            </div>

            <ModelsProductsAddToCartModalFeatures />

            <div class="flex flex-col sm:flex-row gap-3">
                <Button
                    v-if="product.status === 'in-stock'"
                    :disabled="loading"
                    class="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 transition-colors dark:text-white"
                    @click="addToCart"
                >
                    <template v-if="loading">
                        <div
                            class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                        />
                    </template>

                    {{ t("products.title") }}
                </Button>

                <Button
                    v-if="product.status === 'out-stock'"
                    disabled
                    class="flex-1 bg-gray-400 text-white cursor-not-allowed select-none h-12"
                >
                    <X class="size-4 mr-2" />
                    {{ t("products.buttons.out_of_stock") }}
                </Button>

                <Button
                    v-if="product.status === 'soon'"
                    disabled
                    class="flex-1 bg-blue-500 text-white h-12 cursor-not-allowed select-none"
                >
                    <Clock class="size-4 mr-2" />
                    {{ t("products.buttons.coming_soon") }}
                </Button>

                <DialogClose as-child>
                    <Button variant="outline" class="sm:w-auto h-12">
                        {{ t("products.continue_button") }}
                    </Button>
                </DialogClose>
            </div>

            <div class="flex items-center gap-2">
                <SettingsLocale />
                <SettingsColorMode
                    :content-props="{
                        align: 'end',
                    }"
                />
            </div>
        </div>
    </DialogContent>
</template>

<i18n lang="yaml">
en-US:
    add_product:
        added:
            title: "Product added to the cart"
            description: "The product has been successfully added"
        updated:
            title: "Quantity updated"
            description: "The quantity of the product in the cart has been modified"

    products:
        title: "Add to Cart"
        total_label: "Total"
        continue_button: "Continue Shopping"
        add_to_cart_button: "Add to Cart"
        buttons:
            out_of_stock: "Out of Stock"
            coming_soon: "Coming Soon"

es-ES:
    add_product:
        added:
            title: "Producto agregado al carrito"
            description: "El producto ha sido añadido exitosamente"
        updated:
            title: "Cantidad actualizada"
            description: "La cantidad del producto en el carrito ha sido modificada"

    products:
        title: "Agregar al carrito"
        total_label: "Total"
        continue_button: "Continuar Viendo"
        add_to_cart_button: "Agregar al carrito"
        buttons:
            out_of_stock: "Producto Agotado"
            coming_soon: "Próximamente Disponible"
</i18n>
