<script setup lang="ts">
    // TODO: when clicked it should redirect to /shopping-bag

    import { ShoppingBag } from "lucide-vue-next";

    const { $eventBus } = useNuxtApp();
    const { loggedIn } = useUserSession();

    const { data, refresh, execute } = useFetch(
        "/api/data/shopping-bag/count-products",
        {
            method: "get",
            key: "shopping-bag:product-count",
            immediate: false,
        },
    );

    const formattedCount = computed(() => {
        if (!data.value) return;

        if (data.value.data.count > 99) return "99+";

        return data.value.data.count.toString();
    });

    onMounted(() => {
        $eventBus.on("shopping-bag:product-count:refresh", () => refresh());

        if (loggedIn.value) execute();
    });
</script>

<template>
    <Button variant="outline" size="icon" class="relative" as-child>
        <NuxtLink :to="$localeRoute({ path: '/shopping-bag' })">
            <ShoppingBag class="size-4" />

            <div
                v-if="data && data.data.count !== 0 && formattedCount"
                class="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full size-5 flex items-center justify-center font-medium"
            >
                {{ formattedCount }}
            </div>
        </NuxtLink>
    </Button>
</template>
