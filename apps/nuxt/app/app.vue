<script setup lang="ts">
    import "vue-sonner/style.css";

    const { finalizePendingLocaleChange } = useI18n();

    async function onBeforeEnter() {
        await finalizePendingLocaleChange();
        await refreshNuxtData();
    }
</script>

<template>
    <NuxtLayout>
        <NuxtRouteAnnouncer />
        <NuxtLoadingIndicator color="bg-primary" />
        <NuxtPage :transition="{ name: 'my', mode: 'out-in', onBeforeEnter }" />
        <Toaster class="pointer-events-auto" />
    </NuxtLayout>
</template>

<style>
    .my-enter-active,
    .my-leave-active {
        transition: opacity 0.3s;
    }
    .my-enter,
    .my-leave-active {
        opacity: 0;
    }
</style>
