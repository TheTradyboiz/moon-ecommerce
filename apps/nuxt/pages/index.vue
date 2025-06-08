<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            label: "pages.home.title",
            type: "item",
        },
    });

    const { $broadcast } = useNuxtApp();

    onMounted(() => {
        $broadcast.on(
            "message",
            () => {
                console.log("Button was clicked on other page");
            },
            { autoCleanup: true },
        );
    });
</script>

<template>
    <Button @click="$broadcast.notify({ event: 'message' })"> Click me </Button>
</template>
