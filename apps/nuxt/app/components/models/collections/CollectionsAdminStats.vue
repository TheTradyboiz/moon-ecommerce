<script setup lang="ts">
    const { safeT } = useSafeTranslation();

    const { data: stats } = useFetch("/api/admin/collections/stats", {
        method: "get",
        key: "admin:collection:stats",
    });

    const statsFormatted = computed(() => {
        if (!stats.value) return [];

        return [
            {
                title: "Total Colecciones",
                value: stats.value.data.totalCollections,
                message: `${stats.value.data.activeCollections} activas`,
            },
            {
                title: "Total de Productos",
                value: stats.value.data.totalProductsCount,
                message: "En todas las colecciones",
            },
        ];
    });
</script>

<template>
    <div class="grid md:grid-cols-2 gap-6">
        <Card v-for="stat in statsFormatted" class="gap-2">
            <CardHeader>
                <CardTitle class="text-sm font-medium text-gray-600">{{
                    safeT(stat.title)
                }}</CardTitle>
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
