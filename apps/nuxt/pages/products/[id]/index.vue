<script setup lang="ts">
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();
    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await $fetch("/api/data/products/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });
</script>

<template>
    <div>product single page</div>
</template>
