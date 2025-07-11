<script setup lang="ts">
    definePageMeta({
        title: "",
        breadcrumb: {
            type: "item",
            label: "dev",
        },
        middleware: ["dev-only"],
    });

    const { data } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });
</script>

<template>
    <code>
        {{ data }}
    </code>
</template>
