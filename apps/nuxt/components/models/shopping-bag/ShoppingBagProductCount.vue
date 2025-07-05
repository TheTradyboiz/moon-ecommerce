<script setup lang="ts">
    // TODO: when clicked it should redirect to /shopping-bag
    // TODO: this looks really bad

    import { ShoppingBag } from "lucide-vue-next";

    const { $eventBus } = useNuxtApp();

    const { data, refresh } = useFetch(
        "/api/data/shopping-bag/count-products",
        {
            method: "get",
            key: "shopping-bag:product-count",
        },
    );

    onMounted(() => {
        $eventBus.on("shopping-bag:product-count:refresh", () => refresh());
    });
</script>

<template>
    <Button variant="outline" size="icon" class="relative">
        <ShoppingBag />

        <div
            v-if="data && data.data.count !== 0"
            class="absolute -top-2 -right-2 bg-green-500 text-white text-xs"
        >
            {{ data.data.count }}
        </div>
    </Button>
</template>
