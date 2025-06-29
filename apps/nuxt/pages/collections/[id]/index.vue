<script setup lang="ts">
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await $fetch("/api/data/collections/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });

    const { localizedData } = useCollection(id);
    const breadcrumbs = useBreadcrumb();

    onMounted(() => {
        breadcrumbs.push({
            type: "item",
            label: localizedData.value!.name,
            href: route.path,
            parent: {
                type: "link",
            },
        });
    });
</script>

<template>
    <div>
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        {{ breadcrumbs }}
    </div>
</template>
