<script setup lang="ts">
    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });
    const breadcrumb = useBreadcrumb();

    useSetI18nParams()({
        "en-US": { id: id.value },
        "es-ES": { id: id.value },
    });

    const route = useRoute();

    onMounted(() => {
        breadcrumb.afterInit(() => [
            {
                type: "item",
                label: "Collection",
                href: route.path,
                key: "collection:collection",
                parent: {
                    type: "link",
                },
            },
        ]);

        $fetch("/api/data/collections/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError() {
                navigateTo(
                    $localeRoute({
                        name: "admin-collections",
                        query: {
                            error: "object_not_found" satisfies ServerResponse.ErrorType,
                        },
                    }),
                );
                return;
            },
        });
    });
</script>

<template><div>Hola limdo</div></template>
