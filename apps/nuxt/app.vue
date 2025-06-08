<script setup lang="ts">
    const { finalizePendingLocaleChange } = useI18n();

    async function onBeforeEnter() {
        await finalizePendingLocaleChange();
        await refreshNuxtData();
    }
</script>

<template>
    <NuxtLayout>
        <NuxtRouteAnnouncer />
        <NuxtPage :transition="{ name: 'my', mode: 'out-in', onBeforeEnter }" />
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
