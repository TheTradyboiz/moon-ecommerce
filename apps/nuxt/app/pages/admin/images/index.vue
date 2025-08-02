<script setup lang="ts">
    definePageMeta({
        title: "pages.admin.images.title",
        breadcrumb: {
            type: "item",
            label: "pages.admin.images.title",
            parent: {
                type: "link",
            },
        },
        middleware: ["admin"],
    });
</script>

<template>
    <!-- TODO Move the component here .-. -->
    <ModelsImagesManage />
</template>
