<script setup lang="ts">
    definePageMeta({
        title: "",
        breadcrumb: {
            type: "item",
            label: "dev",
        },
        middleware: ["dev-only"],
    });

    const { locales } = useI18n();
</script>

<template>
    <div>{{ locales }}</div>
</template>
