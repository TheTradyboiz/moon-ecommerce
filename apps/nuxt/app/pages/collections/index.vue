<script setup lang="ts">
    definePageMeta({
        title: "pages.collections.title",
        breadcrumb: {
            type: "item",
            label: "pages.collections.title",
            parent: {
                type: "link",
            },
        },
    });
</script>

<template>
    <div>
        <LazyModelsCollectionsListHero hydrate-never />
        <ModelsCollectionsListFeaturedSection />
        <LazyModelsCollectionsListRestSection hydrate-on-visble />
        <LazyModelsCollectionsListCTA hydrate-on-interaction class="mt-4" />
    </div>
</template>
