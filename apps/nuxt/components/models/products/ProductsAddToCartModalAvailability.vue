<script setup lang="ts">
    interface Props {
        product: Models.Product.CardProduct;
    }

    const THRESHOLD = 10;

    const { product } = defineProps<Props>();
    const { t } = useI18n({ useScope: "local" });

    const stockMessage = computed(() => {
        if (product.status === "in-stock") {
            if (product.quantityInInventory <= 10) {
                return t("stock_status.limited", {
                    count: product.quantityInInventory,
                });
            }
            return t("stock_status.available");
        }

        if (product.status === "out-stock") {
            return t("stock_status.unavailable");
        }

        return t("stock_status.coming_soon");
    });
</script>

<template>
    <div class="space-y-2">
        <div class="flex items-center justify-between">
            <Label class="text-sm font-medium text-gray-700">{{
                t("title")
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

<i18n lang="yaml">
en-US:
    title: "Availability"
    stock_status:
        available: "In Stock"
        limited: "Only {count} left"
        unavailable: "Out of Stock"
        coming_soon: "Coming Soon"

es-ES:
    title: "Disponibilidad"
    stock_status:
        available: "Disponible"
        limited: "Solo quedan {count} unidades"
        unavailable: "Agotado"
        coming_soon: "Próximamente"
</i18n>
