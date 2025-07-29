<script setup lang="ts">
    // TODO: i18n

    interface Emits {
        valid: [];
        iddle: [];
        forceBack: [];
    }

    const emit = defineEmits<Emits>();

    const { data } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });

    const store = usePlaceOrderStore();

    const mainCurrency = computed(() => {
        if (!data.value) return;
        return data.value.data?.[0]?.currency;
    });

    const summary = computed(() => {
        if (!data.value || !mainCurrency.value) return;

        const subTotal = data.value.data.reduce(
            (acc, current) =>
                acc + Number(current.fullPrice) * Number(current.quantity),
            0,
        );

        const total = data.value.data.reduce((acc, current) => {
            const fullPrice = Number(current.fullPrice);
            const discount = Number(current.discount);

            return acc + fullPrice * (1 - discount) * current.quantity;
        }, 0);

        return {
            subTotal: useCurrency(subTotal, mainCurrency.value),
            discounts: useCurrency(subTotal - total, mainCurrency.value),
            total: useCurrency(total, mainCurrency.value),
            itemCount: data.value.data.length,
        };
    });

    onMounted(() => {
        if (!store.addressId) emit("forceBack");
    });
</script>

<template>
    <Card v-if="summary">
        <CardHeader>
            <CardTitle>{{ $t("models.shopping_bag.summary.title") }}</CardTitle>
        </CardHeader>
        <CardContent class="space-y-2">
            <div class="space-y-3">
                <div class="flex justify-between">
                    <span>{{
                        $t("models.shopping_bag.summary.subtotal", {
                            count: summary.itemCount,
                        })
                    }}</span>
                    <span>{{ summary.subTotal.format() }}</span>
                </div>

                <div
                    v-if="summary.discounts.value > 0"
                    class="flex justify-between text-green-600"
                >
                    <span class="font-medium">
                        {{ $t("models.shopping_bag.summary.savings") }}
                    </span>
                    <span>- {{ summary.discounts.format() }}</span>
                </div>

                <Separator />

                <div class="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{{ summary.total.format() }}</span>
                </div>

                <ModelsShoppingBagInfo :main-currency="mainCurrency" />
            </div>

            <slot name="controls" />
        </CardContent>
    </Card>
</template>
