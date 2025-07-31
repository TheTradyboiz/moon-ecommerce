<script setup lang="ts">
    import { Share2 } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id?.toString());

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    const {
        collection,
        localizedData,
        products,
        productMeta,
        loadPage,
        mainImage,
        allImages,
    } = useCollection(id, 12);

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

        $fetch("/api/data/collections/exists", {
            method: "GET",
            query: {
                id,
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
                    :meta="{
                        pageSize: productMeta?.pageSize,
                        totalPages: productMeta?.totalPages,
                    }"
                    class="flex flex-wrap gap-6"
                    @load-page="loadPage"
                >
                    <template #item="{ $item }">
                        <ModelsProductsCard :product="$item" />
                    </template>
                </PaginationRoot>
            </div>
        </section>
    </div>
</template>
