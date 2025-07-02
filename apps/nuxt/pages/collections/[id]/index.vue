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

    const { data: collection, localizedData } = useCollection(id);
    const breadcrumbs = useBreadcrumb();
    const injection = useInjectionKeys();

    injection.put("collection:id", id);

    onMounted(() => {
        watch(
            () => localizedData.value,
            () => {
                if (!localizedData.value?.name) return;

                breadcrumbs.push({
                    type: "item",
                    label: localizedData.value.name,
                    href: route.path,
                    parent: {
                        type: "link",
                    },
                });
            },
            { immediate: true, once: true },
        );
    });
</script>

<template>
    <div v-if="collection?.data">
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <CollectionsDetailHero />
    </div>
</template>
