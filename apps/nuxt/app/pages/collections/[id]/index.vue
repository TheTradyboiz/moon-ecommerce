<script setup lang="ts">
    import { Share2 } from "lucide-vue-next";

    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id: id.value },
        "es-ES": { id: id.value },
    });

    const {
        collection,
        localizedData,
        products,
        productMeta,
        loadPage,
        mainImage,
        allImages,
    } = useCollection(id);

    const route = useRoute();
    const breadcrumbs = useBreadcrumb();

    function handleShare() {
        navigator.clipboard
            .writeText(window.location.toString())
            .then(() => toast.success("Copied to clipboard"))
            .catch(() => toast.error("Could not copy to clipboard"));
    }

    onMounted(() => {
        whenever(
            localizedData,
            () => {
                breadcrumbs.afterInit(() => [
                    {
                        type: "item",
                        label: localizedData.value?.name || "",
                        key: "collection:breadcrumb",
                        href: route.path,
                        parent: {
                            type: "link",
                        },
                    },
                ]);
            },
            { immediate: true, once: true, flush: "post" },
        );

        watch(
            () => productMeta.value.pageSize,
            () => {
                console.log("size", productMeta.value.pageSize);
            },
            { immediate: true },
        );

        watch(
            () => productMeta.value.totalPages,
            () => {
                console.log("total", productMeta.value.totalPages);
            },
            { immediate: true },
        );

        $fetch("/api/data/collections/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError() {
                navigateTo(
                    $localeRoute({
                        path: "/",
                        query: {
                            error: "object_not_found" satisfies ServerResponse.ErrorType,
                        },
                    }),
                );
                return;
            },
        });
    });
</script>

<template>
    <div>
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <ModelsCollectionsDetailHero
            :main-image="mainImage"
            :all-images="allImages ?? []"
            :translations="localizedData"
            :product-count="collection?.data.productCount ?? 0"
        />

        <section class="py-8 border-y">
            <div class="container px-4">
                <div
                    class="flex flex-col md:flex-row justify-end items-center space-y-4 md:space-y-0"
                >
                    <div class="flex items-center space-x-2">
                        <Button variant="outline" @click="handleShare">
                            <Share2 class="mr-2 h-4 w-4" />
                            {{ $t("models.collections.index.share") }}
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-16">
            <div class="container px-4 mx-auto">
                <div class="max-w-4xl mx-auto text-center space-y-6">
                    <h2 class="text-3xl font-bold">
                        La Historia Detrás de la Colección
                    </h2>
                    <p class="text-lg text-gray-600 leading-relaxed">
                        {{ localizedData?.longDescription }}
                    </p>
                </div>
            </div>
        </section>

        <section class="py-16">
            <div class="px-4">
                <div
                    class="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0"
                >
                    <h2 class="text-2xl font-bold">
                        {{ $t("models.collections.index.products_title") }}
                    </h2>
                </div>

                <PaginationRoot
                    :items="products"
                    :delay-on-mount="200"
                    index="id"
                    :page-size="() => productMeta.pageSize"
                    :total-pages="() => productMeta.totalPages"
                    class="flex flex-wrap gap-6"
                    @load-page="loadPage"
                >
                    <template #skeleton="{ pageSize, $attrs }">
                        <div v-bind="$attrs" class="w-full">
                            <template v-for="_ in pageSize" :key="_">
                                <Card class="grow pt-0 cursor-default border-0">
                                    <Skeleton class="h-64" />

                                    <CardContent class="p-4 space-y-2">
                                        <Skeleton class="w-full h-6" />
                                        <Skeleton class="w-full h-6" />
                                        <Skeleton class="w-full h-6" />
                                        <div
                                            class="flex items-center justify-between"
                                        >
                                            <Skeleton class="w-[200px] h-8" />
                                            <Skeleton class="w-[150px] h-8" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </template>
                        </div>
                    </template>

                    <template #item="{ $item }">
                        <ModelsProductsCard :product="$item" />
                    </template>
                </PaginationRoot>
            </div>
        </section>
    </div>
</template>
