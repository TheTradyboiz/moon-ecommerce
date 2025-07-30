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
        middleware: ["admin"],
    });

    const { locale } = useI18n();
    const _ = ref<string>("");
    const searchValue = useDebounce(_, 2000);

    const { data } = useLazyFetch("/api/admin/collections/search", {
        method: "get",
        key: "admin:collection:search-value",
        query: {
            searchValue,
            locale,
        },
        watch: [searchValue, locale],
    });
</script>

<template>
    <div class="container mx-auto px-4 h-full flex flex-col">
        <!-- Admin page for collections TODO:
        <ul>
            <li>display all the collections</li>
            <li>show edit & delete button for each one</li>
            <li>
                button to add a collection, maybe in a separated page
                /admin/collections/create
            </li>
        </ul> -->

        <ModelsCollectionsAdminStats class="mb-8" />
        <ModelsCollectionsAdminSearchInput v-model="_" class="mb-6" />

        <code>
            {{ data?.data.length }}
        </code>
    </div>
</template>
