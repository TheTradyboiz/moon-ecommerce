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
        <HomeHero />
        <Separator />
        <LazyHomeFeatures hydrate-never />
        <Separator />
        <HomePopularCollections />
        <Separator />
        <HomeStats />
        <HomeSuscribe />
        <HomeFooter />
    </div>
</template>
