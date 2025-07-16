<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            type: "item",
            label: "pages.home.title",
        },
    });

    const { on } = useRouteError();

    onMounted(() => {
        on("not_enough_permissions", () => {
            toast.warning("Not Enough Permissions");
        });
    });
</script>

<template>
    <div>
        <LazyHomeHero hydrate-on-interaction />
        <Separator />
        <LazyHomeFeatures hydrate-never />
        <Separator />
        <HomePopularCollections />
        <LazyHomeSuscribe hydrate-on-interaction />
        <LazyHomeFooter hydrate-on-interaction />
    </div>
</template>
