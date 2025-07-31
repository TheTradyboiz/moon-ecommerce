<script setup lang="ts">
    import { Plus, Upload } from "lucide-vue-next";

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
    const { on } = useRouteError();
    const { safeT } = useSafeTranslation();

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

    onMounted(() => {
        on("object_not_found", ({ title, description }) => {
            toast.error(
                safeT(title, $t("server.errors.object_not_found.title")),
                {
                    description: safeT(
                        description,
                        $t("server.errors.object_not_found.description"),
                    ),
                },
            );
        });
    });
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
