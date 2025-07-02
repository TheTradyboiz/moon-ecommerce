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
        <LazyCollectionsListHero hydrate-never />
        <CollectionsListFeaturedSection />
        <LazyCollectionsListRestSection hydrate-on-visble />
        <LazyCollectionsListCTA hydrate-on-interaction class="mt-4" />
    </div>
</template>
