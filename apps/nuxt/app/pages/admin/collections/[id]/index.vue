<script setup lang="ts">
    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });
    const breadcrumb = useBreadcrumb();

    useSetI18nParams()({
        "en-US": { id: id.value },
        "es-ES": { id: id.value },
    });

    const route = useRoute();

    const { localizedData } = useCollection(id.value, 12);

    onMounted(() => {
        whenever(
            localizedData,
            () => {
                breadcrumb.afterInit(() => [
                    {
                        type: "item",
                        label: localizedData.value?.name || "",
                        href: route.path,
                        key: "collection:collection",
                        parent: {
                            type: "link",
                        },
                    },
                ]);
            },
            { immediate: true, once: true, flush: "post" },
        );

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

<template>
    <div>
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        Hola limdo
    </div>
</template>
