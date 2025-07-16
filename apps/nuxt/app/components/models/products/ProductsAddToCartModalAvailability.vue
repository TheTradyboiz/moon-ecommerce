<script setup lang="ts">
    interface Props {
        product: Models.Product.CardProduct;
    }

    const THRESHOLD = 10;

    const { product } = defineProps<Props>();
    const { t } = useI18n();

    const stockMessage = computed(() => {
        if (product.status === "in-stock") {
            if (product.quantityInInventory <= 10) {
                return t("models.products.stock_status.limited", {
                    count: product.quantityInInventory,
                });
            }
            return t("models.products.stock_status.available");
        }

        if (product.status === "out-stock") {
            return t("models.products.stock_status.unavailable");
        }

        return t("models.products.stock_status.coming_soon");
    });
</script>

<template>
    <div class="space-y-2">
        <div class="flex items-center justify-between">
            <Label class="text-sm font-medium text-gray-700">{{
                $t("models.products.stock_status.title")
            }}</Label>
            <div
                class="flex items-center space-x-2"
                :class="{
                    'text-orange-600':
                        product.status === 'in-stock' &&
                        product.quantityInInventory <= THRESHOLD,

                    'text-green-600':
                        product.status === 'in-stock' &&
                        product.quantityInInventory > THRESHOLD,

                    'text-red-500': product.status === 'out-stock',

                    'text-blue-600': product.status === 'soon',
                }"
            >
                <div
                    v-if="product.status === 'in-stock'"
                    class="size-2 rounded-full"
                    :class="{
                        'bg-green-500': product.quantityInInventory > THRESHOLD,
                        'bg-orange-600':
                            product.quantityInInventory <= THRESHOLD,
                    }"
                />
                <div
                    v-if="product.status === 'out-stock'"
                    class="size-2 bg-red-500 rounded-full"
                />
                <div
                    v-if="product.status === 'soon'"
                    class="size-2 bg-blue-500 rounded-full"
                />
                <span class="text-sm font-medium">{{ stockMessage }}</span>
            </div>
        </div>
    </div>
</template>
