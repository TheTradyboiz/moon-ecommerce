<script setup lang="ts">
    definePageMeta({
        title: "pages.admin.title",
        breadcrumb: {
            type: "item",
            label: "pages.admin.title",
            parent: {
                type: "link",
            },
        },
        middleware: ["admin"],
    });
</script>

<template>
    <div>Hello There</div>
</template>
