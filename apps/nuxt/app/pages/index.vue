<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            type: "item",
            label: "pages.home.title",
        },
    });

    const { on } = useRouteError();
    const { t } = useI18n();
    const { safeT } = useSafeTranslation();

    onMounted(() => {
        on("object_not_found", ({ title, description }) => {
            toast.error(
                safeT(title, t("server.errors.object_not_found.title")),
                {
                    description: safeT(
                        description,
                        t("server.errors.object_not_found.description"),
                    ),
                },
            );
        });

        on("unauthorized", ({ title, description }) => {
            toast.error(safeT(title, t("server.errors.unauthorized.title")), {
                description: safeT(
                    description,
                    t("server.errors.unauthorized.description"),
                ),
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
