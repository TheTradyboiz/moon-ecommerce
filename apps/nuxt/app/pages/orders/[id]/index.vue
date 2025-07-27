<script setup lang="ts">
    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    const breadcrumb = useBreadcrumb();
    const route = useRoute();
    const { data } = useFetch(`/api/data/orders/${id.value}`, {
        method: "get",
    });

    onMounted(() => {
        watch(
            data,
            () => {
                if (!data.value?.data) return;

                breadcrumb.push({
                    type: "item",
                    label: `Pedido #${data.value.data.id}`,
                    href: route.path,
                    parent: {
                        type: "link",
                    },
                });
            },
            { immediate: true, once: true },
        );

        $fetch("/api/data/orders/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError(error) {
                navigateTo(
                    $localeRoute({
                        path: "/",
                        query: {
                            error: error.response
                                .statusText as ServerResponse.ErrorType,
                        },
                    }),
                );

                return;
            },
        });
    });
</script>

<template>
    <div>
        {{ data }}
    </div>
</template>
