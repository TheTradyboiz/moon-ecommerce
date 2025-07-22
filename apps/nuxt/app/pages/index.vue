<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            type: "item",
            label: "pages.home.title",
        },
    });

    const { on } = useRouteError();
    const { safeT } = useSafeTranslation();

    onMounted(() => {
        on("not_enough_permissions", () => {
            toast.warning("Not Enough Permissions");
        });

        on("object_not_found", () => {
            toast.error("Resource does not exists");
        });

        on("unauthorized", ({ title, description }) => {
            toast.warning(safeT(title, "Unauthorized"), {
                description: safeT(description),
            });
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
