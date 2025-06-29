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
        <LazyCollectionsHero hydrate-never />
        <CollectionsFeaturedSection />
        <LazyCollectionsRestSection hydrate-on-visble />
        <LazyCollectionsCTA hydrate-on-interaction class="mt-4" />
    </div>
</template>
