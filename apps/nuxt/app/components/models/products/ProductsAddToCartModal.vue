<script setup lang="ts">
    import currency from "currency.js";

    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();
    const modal = useModal();

    const quantity = ref<number>(1);
    const total = computed(() => {
        return useCurrency(
            currency(product.fullPrice)
                .multiply(1 - product.discount)
                .multiply(quantity.value).value,
            product.currency,
        );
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
                <ModelsProductsQuantitySelector
                    v-model:model-value="quantity"
                    :max-quantity="
                        product.quantityInInventory - product.reservedQuantity
                    "
                />

                <div class="bg-gray-50 dark:bg-gray-800/40 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <span class="text-lg font-semibold select-none"
                            >Total:</span
                        >
                        <span class="text-2xl font-bold text-purple-600">{{
                            total.format()
                        }}</span>
                    </div>
                </div>
            </div>

            <ModelsProductsFeatures />

            <div class="flex flex-col sm:flex-row gap-3">
                <ModelsProductsAddToCartButton
                    :status="product.status"
                    :product-id="product.id"
                    :quantity="quantity"
                />

                <Button class="h-12" as-child>
                    <NuxtLink
                        :to="
                            $localeRoute({
                                name: 'products-id',
                                params: { id: product.id },
                            })
                        "
                        @click="modal.open.value = false"
                    >
                        {{ $t("models.products.buttons.details") }}
                    </NuxtLink>
                </Button>

                <DialogClose as-child>
                    <Button variant="ghost" class="sm:w-auto h-12">
                        {{ $t("models.products.buttons.continue") }}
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
