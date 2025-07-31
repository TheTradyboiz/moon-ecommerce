<script setup lang="ts">
    import { Plus, Upload } from "lucide-vue-next";
    import type { AsyncDataRequestStatus } from "#app";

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

    const { data, status } = useLazyFetch("/api/admin/collections/search", {
        method: "get",
        key: "admin:collection:search-value",
        query: {
            searchValue,
            locale,
        },
        watch: [searchValue, locale],
    });

    const parsedData = computed(() => {
        if (!data.value?.data) return;

        return data.value.data.map((collection) => ({
            ...collection,
            createdAt: new Date(collection.createdAt),
            updatedAt: new Date(collection.updatedAt),
            activeUntil: collection.activeUntil
                ? new Date(collection.activeUntil)
                : null,
        }));
    });

    const showLoader = computed(
        () => _.value !== searchValue.value || status.value === "pending",
    );
</script>

<template>
    <div class="container mx-auto px-4 h-full flex flex-col">
        <LazyModelsCollectionsAdminStats hydrate-never class="mb-8" />
        <LazyModelsCollectionsAdminSearchInput
            hydrate-on-interaction
            :show-loader="showLoader"
            v-model="_"
            class="mb-6"
        />

        <ModelsCollectionsAdminTable
            :search-value="searchValue"
            :collections="parsedData"
        />

        <div class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" as-child>
                <NuxtLink>
                    <Plus class="mr-2 h-4 w-4" />
                    Crear Nueva Colección
                </NuxtLink>
            </Button>
            <Button variant="outline">
                <Upload class="mr-2 h-4 w-4" />
                Importar
            </Button>
        </div>
    </div>
</template>
