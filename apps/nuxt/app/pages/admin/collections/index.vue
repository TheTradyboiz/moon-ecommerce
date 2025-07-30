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

    const searchValue = ref<string>("");
    useDebounce(searchValue, 300);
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
        <ModelsCollectionsAdminSearchInput v-model="searchValue" class="mb-6" />
    </div>
</template>
