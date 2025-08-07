<script setup lang="ts">
    const { data: stats } = useLazyFetch("/api/admin/collections/stats", {
        method: "get",
        key: "admin:collection:stats",
    });

    const statsFormatted = computed(() => {
        if (!stats.value) return [];

        return [
            {
                title: $t("models.collections.stats.total_collections"),
                value: stats.value.data.totalCollections,
                message: $t("models.collections.stats.active_collections", {
                    count: stats.value.data.activeCollections,
                }),
            },
            {
                title: $t("models.collections.stats.total_products"),
                value: stats.value.data.totalProductsCount,
                message: $t("models.collections.stats.total_products_message"),
            },
        ];
    });
</script>

<template>
    <div class="grid md:grid-cols-2 gap-6">
        <Card
            v-for="(stat, index) in statsFormatted"
            :key="index"
            class="gap-2"
        >
            <CardHeader>
                <CardTitle class="text-sm font-medium text-gray-600">
                    {{ stat.title }}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div class="text-2xl font-bold">
                    {{ stat.value }}
                </div>
                <p class="text-xs text-gray-500">
                    {{ stat.message }}
                </p>
            </CardContent>
        </Card>
    </div>
</template>
