<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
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
    <button @click="$broadcast.notify({ event: 'message' })">Click me</button>
</template>
