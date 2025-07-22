<script setup lang="ts">
    definePageMeta({
        title: "",
        breadcrumb: {
            type: "item",
            label: "dev",
        },
        middleware: ["dev-only"],
    });

    const { data } = useFetch("/api/data/orders", {
        method: "get",
        key: "get:orders",
    });
</script>

<template>
    <code>
        <pre>
            {{ data }}

        </pre>
    </code>
</template>
