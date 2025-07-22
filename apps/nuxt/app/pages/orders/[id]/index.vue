<script setup lang="ts">
    import type { H3Error } from "h3";

    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    const errorToast = useServerErrorToast();

    await $fetch("/api/data/orders/exists", {
        method: "GET",
        query: {
            id: id.value,
        },
        onResponseError(error) {
            navigateTo(
                $localeRoute({
                    path: "/",
                    query: { error: error.response.statusText },
                }),
            );

            return;
        },
    });
</script>

<template>
    <div>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel hic saepe
        ipsa consectetur, labore soluta voluptate beatae non fuga quo dolor
        assumenda ad corporis praesentium aut similique reprehenderit. Et,
        tenetur.
    </div>
</template>
