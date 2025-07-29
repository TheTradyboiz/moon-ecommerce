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
</script>

<template>
    <div>
        Admin page for collections TODO:
        <ul>
            <li>display all the collections</li>
            <li>show edit & delete button for each one</li>
            <li>
                button to add a collection, maybe in a separated page
                /admin/collections/create
            </li>
        </ul>
    </div>
</template>
