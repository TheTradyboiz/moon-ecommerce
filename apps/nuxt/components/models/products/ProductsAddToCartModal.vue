<script setup lang="ts">
    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();

    const { t } = useI18n({ useScope: "local" });

    const quantity = ref<number>(1);
    const total = computed(() => {
        return product.fullPrice
            .multiply(1 - product.discount.value)
            .multiply(quantity.value);
    });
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
                <ModelsProductsAddToCartButton
                    :status="product.status"
                    :product-id="product.id"
                    :quantity="quantity"
                />

                <Button class="h-12"> See details </Button>

                <DialogClose as-child>
                    <Button variant="ghost" class="sm:w-auto h-12">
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
        total_label: "Total"
        continue_button: "Continue Shopping"

es-ES:
    add_product:
        added:
            title: "Producto agregado al carrito"
            description: "El producto ha sido añadido exitosamente"
        updated:
            title: "Cantidad actualizada"
            description: "La cantidad del producto en el carrito ha sido modificada"

    products:
        total_label: "Total"
        continue_button: "Continuar Viendo"
</i18n>
