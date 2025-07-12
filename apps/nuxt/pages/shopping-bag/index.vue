<script setup lang="ts">
    definePageMeta({
        title: "pages.shopping_bag.title",
        breadcrumb: {
            type: "item",
            label: "pages.shopping_bag.title",
            parent: {
                type: "link",
            },
        },
    });

    const { data } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });
</script>

<template>
    <code>
        {{ data?.data.length }}
    </code>
</template>
